import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

let pdfjsLibPromise = null;

async function getPdfJs() {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ]).then(([pdfjs, workerModule]) => {
      pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
      return pdfjs;
    });
  }
  return pdfjsLibPromise;
}

function normalizePdfError(err, fileName = '') {
  const name = fileName ? ` "${fileName}"` : '';
  const msg = String(err?.message || err || '');
  if (msg.toLowerCase().includes('encrypt') || msg.toLowerCase().includes('password')) {
    return new Error(
      `The PDF${name} is password-protected or encrypted. Please unlock it first and try again.`
    );
  }
  if (msg.toLowerCase().includes('invalid') || msg.toLowerCase().includes('header')) {
    return new Error(`The file${name} does not appear to be a valid PDF document.`);
  }
  return new Error(msg || `Could not process PDF${name}.`);
}

export async function getPdfInfo(file) {
  try {
    const buffer = await file.arrayBuffer();
    const doc = await PDFDocument.load(buffer);
    return {
      pageCount: doc.getPageCount(),
      size: file.size,
      name: file.name,
    };
  } catch (err) {
    throw normalizePdfError(err, file.name);
  }
}

export function parsePageRanges(rangeStr, totalPages) {
  const trimmed = (rangeStr || '').trim();
  if (!trimmed) {
    throw new Error('Please enter at least one page number or range (for example: 1-3, 5).');
  }

  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);
  const groups = [];
  const flatPages = [];
  const seen = new Set();

  for (const part of parts) {
    if (/^\d+$/.test(part)) {
      const page = Number(part);
      if (page < 1 || page > totalPages) {
        throw new Error(`Page ${page} is out of range. This PDF has ${totalPages} page(s).`);
      }
      groups.push([page]);
      if (!seen.has(page)) {
        seen.add(page);
        flatPages.push(page);
      }
    } else if (/^\d+\s*-\s*\d+$/.test(part)) {
      const [start, end] = part.split('-').map((n) => Number(n.trim()));
      if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
        throw new Error(`Range "${part}" is out of range. This PDF has ${totalPages} page(s).`);
      }
      if (start > end) {
        throw new Error(`Invalid range "${part}". The start page must be less than or equal to the end page.`);
      }
      const group = [];
      for (let i = start; i <= end; i += 1) {
        group.push(i);
        if (!seen.has(i)) {
          seen.add(i);
          flatPages.push(i);
        }
      }
      groups.push(group);
    } else {
      throw new Error(`Invalid syntax "${part}". Use numbers and ranges like "1-3, 5, 7-9".`);
    }
  }

  if (flatPages.length === 0) {
    throw new Error('No valid pages selected.');
  }

  return { groups, flatPages };
}

export async function mergePdfFiles(files) {
  if (!files || files.length < 2) {
    throw new Error('Please select at least 2 PDF files to merge.');
  }

  const merged = await PDFDocument.create();
  let totalPages = 0;

  for (const file of files) {
    try {
      const buffer = await file.arrayBuffer();
      const doc = await PDFDocument.load(buffer);
      const indices = doc.getPageIndices();
      const copied = await merged.copyPages(doc, indices);
      copied.forEach((page) => merged.addPage(page));
      totalPages += indices.length;
    } catch (err) {
      throw normalizePdfError(err, file.name);
    }
  }

  const bytes = await merged.save({ useObjectStreams: true });
  return {
    blob: new Blob([bytes], { type: 'application/pdf' }),
    pageCount: totalPages,
  };
}

export async function splitPdfFile(file, mode, rangeInput, baseName) {
  let sourceDoc;
  try {
    const buffer = await file.arrayBuffer();
    sourceDoc = await PDFDocument.load(buffer);
  } catch (err) {
    throw normalizePdfError(err, file.name);
  }

  const totalPages = sourceDoc.getPageCount();

  if (mode === 'extract') {
    const { flatPages } = parsePageRanges(rangeInput, totalPages);
    const outDoc = await PDFDocument.create();
    const copied = await outDoc.copyPages(
      sourceDoc,
      flatPages.map((p) => p - 1)
    );
    copied.forEach((p) => outDoc.addPage(p));
    const bytes = await outDoc.save({ useObjectStreams: true });
    return {
      blob: new Blob([bytes], { type: 'application/pdf' }),
      filename: `${baseName}-extracted.pdf`,
      fileCount: 1,
      pageCount: flatPages.length,
    };
  }

  const zip = new JSZip();
  let groups = [];

  if (mode === 'all') {
    for (let i = 1; i <= totalPages; i += 1) {
      groups.push([i]);
    }
  } else {
    groups = parsePageRanges(rangeInput, totalPages).groups;
  }

  for (let idx = 0; idx < groups.length; idx += 1) {
    const pages = groups[idx];
    const partDoc = await PDFDocument.create();
    const copied = await partDoc.copyPages(
      sourceDoc,
      pages.map((p) => p - 1)
    );
    copied.forEach((p) => partDoc.addPage(p));
    const bytes = await partDoc.save({ useObjectStreams: true });
    const label =
      pages.length === 1 ? `page-${pages[0]}` : `pages-${pages[0]}-${pages[pages.length - 1]}`;
    zip.file(`${baseName}-${label}.pdf`, bytes);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  return {
    blob: zipBlob,
    filename: `${baseName}-split.zip`,
    fileCount: groups.length,
    pageCount: totalPages,
  };
}

export async function compressPdfFile(file, { mode = 'lossless', quality = 0.65, scale = 1.25 } = {}, onProgress) {
  const buffer = await file.arrayBuffer();

  if (mode === 'lossless') {
    if (onProgress) onProgress(30);
    let doc;
    try {
      doc = await PDFDocument.load(buffer);
    } catch (err) {
      throw normalizePdfError(err, file.name);
    }
    if (onProgress) onProgress(65);
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setCreator('');
    doc.setProducer('KaamKit');
    const bytes = await doc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: 50,
    });
    if (onProgress) onProgress(100);
    return {
      blob: new Blob([bytes], { type: 'application/pdf' }),
      pageCount: doc.getPageCount(),
      rasterized: false,
    };
  }

  // Strong compression: render each page to JPEG via pdf.js and rebuild with pdf-lib
  const pdfjs = await getPdfJs();
  let pdf;
  try {
    pdf = await pdfjs.getDocument({ data: buffer.slice(0) }).promise;
  } catch (err) {
    throw normalizePdfError(err, file.name);
  }

  const totalPages = pdf.numPages;
  const outDoc = await PDFDocument.create();

  for (let i = 1; i <= totalPages; i += 1) {
    const page = await pdf.getPage(i);
    const origViewport = page.getViewport({ scale: 1 });
    const renderViewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(renderViewport.width));
    canvas.height = Math.max(1, Math.floor(renderViewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;

    const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
    const jpegBytes = await fetch(jpegDataUrl).then((r) => r.arrayBuffer());
    const embedded = await outDoc.embedJpg(jpegBytes);

    const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
    outPage.drawImage(embedded, {
      x: 0,
      y: 0,
      width: origViewport.width,
      height: origViewport.height,
    });

    canvas.width = 0;
    canvas.height = 0;

    if (onProgress) {
      onProgress(Math.round((i / totalPages) * 90));
    }
  }

  const bytes = await outDoc.save({ useObjectStreams: true });
  if (onProgress) onProgress(100);
  return {
    blob: new Blob([bytes], { type: 'application/pdf' }),
    pageCount: totalPages,
    rasterized: true,
  };
}

export async function renderPdfToImages(
  file,
  { format = 'image/png', scale = 2, quality = 0.92, pageRange = '' } = {},
  onProgress
) {
  const pdfjs = await getPdfJs();
  const buffer = await file.arrayBuffer();
  let pdf;
  try {
    pdf = await pdfjs.getDocument({ data: buffer }).promise;
  } catch (err) {
    throw normalizePdfError(err, file.name);
  }

  const totalPages = pdf.numPages;
  let pagesToRender;
  if (pageRange.trim()) {
    pagesToRender = parsePageRanges(pageRange, totalPages).flatPages;
  } else {
    pagesToRender = Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const ext = format === 'image/jpeg' ? 'jpg' : 'png';
  const images = [];

  for (let idx = 0; idx < pagesToRender.length; idx += 1) {
    const pageNum = pagesToRender[idx];
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');

    if (format === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    await page.render({ canvasContext: ctx, viewport }).promise;

    const blob = await new Promise((resolve) => {
      canvas.toBlob(resolve, format, quality);
    });
    const previewUrl = URL.createObjectURL(blob);

    images.push({
      pageNumber: pageNum,
      blob,
      previewUrl,
      width: canvas.width,
      height: canvas.height,
      size: blob.size,
      ext,
    });

    canvas.width = 0;
    canvas.height = 0;

    if (onProgress) {
      onProgress(Math.round(((idx + 1) / pagesToRender.length) * 100));
    }
  }

  return { images, totalPages };
}

export async function createZipFromFiles(items) {
  const zip = new JSZip();
  items.forEach(({ filename, blob }) => {
    zip.file(filename, blob);
  });
  return zip.generateAsync({ type: 'blob' });
}
