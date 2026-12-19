function sortObjectKeys(value) {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeys);
  }
  if (value !== null && typeof value === 'object') {
    return Object.keys(value)
      .sort((a, b) => a.localeCompare(b))
      .reduce((acc, key) => {
        acc[key] = sortObjectKeys(value[key]);
        return acc;
      }, {});
  }
  return value;
}

export function processJson(input, { indent = 2, minify = false, sortKeys = false } = {}) {
  const trimmed = (input || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please paste JSON data to format or validate.', output: '' };
  }
  try {
    let parsed = JSON.parse(trimmed);
    if (sortKeys) {
      parsed = sortObjectKeys(parsed);
    }
    const output = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
    const type = Array.isArray(parsed)
      ? `Array (${parsed.length} item${parsed.length === 1 ? '' : 's'})`
      : parsed === null
      ? 'null'
      : typeof parsed === 'object'
      ? `Object (${Object.keys(parsed).length} key${Object.keys(parsed).length === 1 ? '' : 's'})`
      : typeof parsed;

    return {
      valid: true,
      output,
      error: null,
      type,
      size: new TextEncoder().encode(output).length,
    };
  } catch (err) {
    const message = err?.message || 'Invalid JSON syntax.';
    let lineInfo = null;
    const posMatch = message.match(/position\s+(\d+)/i);
    if (posMatch) {
      const pos = Number(posMatch[1]);
      const upToPos = trimmed.slice(0, pos);
      const lines = upToPos.split('\n');
      lineInfo = `Line ${lines.length}, Column ${lines[lines.length - 1].length + 1}`;
    }
    return {
      valid: false,
      output: '',
      error: message,
      lineInfo,
    };
  }
}

export function encodeBase64(text, urlSafe = false) {
  const bytes = new TextEncoder().encode(text || '');
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  return encoded;
}

export function decodeBase64(input) {
  const cleaned = (input || '').trim().replace(/\s+/g, '');
  if (!cleaned) return '';

  let normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4;
  if (pad === 1) {
    throw new Error('Invalid Base64 string length.');
  }
  if (pad > 0) {
    normalized += '='.repeat(4 - pad);
  }
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(normalized)) {
    throw new Error('Input contains characters that are not valid Base64.');
  }

  let binary;
  try {
    binary = atob(normalized);
  } catch {
    throw new Error('Failed to decode Base64 string. Please check the input.');
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('utf-8').decode(bytes);
  }
}

export function encodeUrlValue(text, mode = 'component') {
  const safe = text || '';
  return mode === 'uri' ? encodeURI(safe) : encodeURIComponent(safe);
}

export function decodeUrlValue(text, { mode = 'component', plusAsSpace = true } = {}) {
  let safe = text || '';
  if (plusAsSpace) safe = safe.replace(/\+/g, ' ');
  return mode === 'uri' ? decodeURI(safe) : decodeURIComponent(safe);
}

export function parseQueryParams(urlOrQuery) {
  const raw = (urlOrQuery || '').trim();
  if (!raw) return [];
  let query = raw;
  const qIndex = raw.indexOf('?');
  if (qIndex !== -1) {
    query = raw.slice(qIndex + 1);
  }
  const hashIndex = query.indexOf('#');
  if (hashIndex !== -1) {
    query = query.slice(0, hashIndex);
  }
  if (!query || (!query.includes('=') && qIndex === -1)) return [];
  try {
    const params = new URLSearchParams(query);
    const out = [];
    params.forEach((value, key) => {
      out.push({ key, value });
    });
    return out;
  } catch {
    return [];
  }
}

const SLUG_STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'of', 'to', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'is', 'are',
]);

export function generateSlug(
  text,
  {
    separator = '-',
    lowercase = true,
    removeStopWords = false,
    removeNumbers = false,
    maxLength = 0,
  } = {}
) {
  let out = (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (lowercase) {
    out = out.toLowerCase();
  }

  out = out.replace(/&/g, ' and ');
  if (removeNumbers) {
    out = out.replace(/[0-9]+/g, ' ');
  }

  out = out.replace(/[^a-zA-Z0-9\s_-]+/g, ' ');

  let parts = out
    .split(/[\s_-]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (removeStopWords) {
    parts = parts.filter((p) => !SLUG_STOP_WORDS.has(p.toLowerCase()));
  }

  let slug = parts.join(separator);
  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength);
    if (slug.endsWith(separator)) {
      slug = slug.slice(0, -separator.length);
    }
  }
  return slug;
}
