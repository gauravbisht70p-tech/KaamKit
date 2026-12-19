import {
  Files,
  Scissors,
  FileDown,
  FileImage,
  Maximize2,
  ArrowRightLeft,
  ImageDown,
  Percent,
  Receipt,
  Calculator,
  Calendar,
  CalendarDays,
  GraduationCap,
  ClipboardCheck,
  AlignLeft,
  Hash,
  Type,
  Eraser,
  Braces,
  Binary,
  Link2,
  Link,
  FileText,
  Image,
  Code2,
} from 'lucide-react';

export const CATEGORIES = [
  {
    id: 'documents',
    name: 'Document Tools',
    shortName: 'Documents',
    description: 'Merge, split, compress and convert PDF files locally in your browser.',
    icon: FileText,
  },
  {
    id: 'images',
    name: 'Image Tools',
    shortName: 'Images',
    description: 'Resize, convert and compress images without uploading them to a server.',
    icon: Image,
  },
  {
    id: 'calculators',
    name: 'Calculators',
    shortName: 'Calculators',
    description: 'Accurate everyday calculators for finance, dates, grades and attendance.',
    icon: Calculator,
  },
  {
    id: 'text',
    name: 'Text Tools',
    shortName: 'Text',
    description: 'Count words and characters, change text case and clean up whitespace.',
    icon: Type,
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    shortName: 'Developer',
    description: 'Format JSON, encode Base64 or URLs and generate clean URL slugs.',
    icon: Code2,
  },
];

export const POPULAR_TOOL_IDS = [
  'merge-pdf',
  'image-compressor',
  'gst-calculator',
  'emi-calculator',
  'word-counter',
  'json-formatter',
];

export const TOOLS = [
  // DOCUMENT TOOLS
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into one document in any order.',
    category: 'documents',
    icon: Files,
    keywords: ['pdf', 'merge', 'combine', 'join', 'documents', 'append'],
    instructions: [
      'Select or drop two or more PDF files from your device.',
      'Use the up and down arrows to arrange the files in your desired order.',
      'Click "Merge PDFs" to combine them inside your browser.',
      'Download the merged PDF file immediately.',
    ],
    faqs: [
      {
        q: 'Are my PDF files uploaded to a server?',
        a: 'No. Merging happens entirely inside your browser using JavaScript. Your documents never leave your device.',
      },
      {
        q: 'Can I reorder files before merging?',
        a: 'Yes. Each added file has move up, move down, and remove controls so you can arrange the exact sequence before creating the final PDF.',
      },
      {
        q: 'What about password-protected PDFs?',
        a: 'Encrypted PDFs cannot be merged directly. Please remove the password protection first, then try merging again.',
      },
    ],
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    name: 'Split PDF',
    description: 'Extract specific pages or split a PDF into separate files.',
    category: 'documents',
    icon: Scissors,
    keywords: ['pdf', 'split', 'extract', 'pages', 'separate', 'cut', 'zip'],
    instructions: [
      'Upload a PDF document to inspect its total number of pages.',
      'Choose whether to extract selected pages into one PDF, split by ranges, or separate every page.',
      'Enter page numbers or ranges such as "1-3, 5, 7-9" if needed.',
      'Click "Split PDF" and download the resulting PDF or ZIP archive.',
    ],
    faqs: [
      {
        q: 'How should I format page ranges?',
        a: 'Use commas to separate pages or ranges. For example, "1-3, 5" selects pages 1, 2, 3, and 5.',
      },
      {
        q: 'What is the difference between Extract and Split by Ranges?',
        a: 'Extract merges all selected pages into a single new PDF. Split by Ranges creates one PDF file per range and packages them in a ZIP download.',
      },
      {
        q: 'Is there any file upload involved?',
        a: 'No. All page inspection, splitting, and ZIP creation run locally in your browser.',
      },
    ],
  },
  {
    id: 'compress-pdf',
    slug: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Reduce PDF file size using lossless cleanup or image compression.',
    category: 'documents',
    icon: FileDown,
    keywords: ['pdf', 'compress', 'reduce', 'size', 'optimize', 'shrink'],
    instructions: [
      'Select the PDF file you want to make smaller.',
      'Choose "Lossless Optimization" to keep text selectable, or "Strong Compression" for maximum size reduction on image-heavy PDFs.',
      'Adjust quality and resolution scale if using Strong Compression.',
      'Click "Compress PDF", review the size savings, and download the result.',
    ],
    faqs: [
      {
        q: 'Why did Lossless Optimization not reduce the file size much?',
        a: 'Already-optimized PDFs or scanned PDFs made of large images have little removable metadata. Switch to Strong Compression to downscale and re-encode pages as JPEG images.',
      },
      {
        q: 'Does Strong Compression keep text selectable?',
        a: 'No. Strong Compression converts each page into a compressed image to achieve smaller file sizes, so text will no longer be selectable or searchable.',
      },
      {
        q: 'Are large PDFs supported?',
        a: 'Yes, within your browser memory limits. Very large documents with dozens of high-resolution pages may take a few seconds to render.',
      },
    ],
  },
  {
    id: 'pdf-to-images',
    slug: 'pdf-to-images',
    name: 'PDF to Images',
    description: 'Convert PDF pages into high-quality PNG or JPG images.',
    category: 'documents',
    icon: FileImage,
    keywords: ['pdf', 'image', 'png', 'jpg', 'jpeg', 'convert', 'render', 'zip'],
    instructions: [
      'Upload a PDF file from your device.',
      'Select output format (PNG or JPG), resolution scale, and optional page range.',
      'Click "Convert to Images" to render each page locally.',
      'Download individual images or grab all of them together as a ZIP file.',
    ],
    faqs: [
      {
        q: 'Should I choose PNG or JPG?',
        a: 'PNG gives sharp text and lossless quality, ideal for documents and diagrams. JPG creates smaller files and works best for photo-heavy pages.',
      },
      {
        q: 'Which resolution scale is recommended?',
        a: '2x gives crisp results for most reading and sharing needs. Use 3x for printing and 1x for quick lightweight previews.',
      },
      {
        q: 'Can I convert only a few pages?',
        a: 'Yes. Enter a page range like "1-2, 4" to render only the pages you need. Leave it blank to convert the entire document.',
      },
    ],
  },

  // IMAGE TOOLS
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize images by exact pixels or percentage with aspect lock.',
    category: 'images',
    icon: Maximize2,
    keywords: ['image', 'resize', 'dimensions', 'width', 'height', 'scale', 'crop', 'photo'],
    instructions: [
      'Upload a JPG, PNG, or WebP image from your device.',
      'Enter your target width and height, pick a preset, or switch to percentage scaling.',
      'Keep "Lock aspect ratio" enabled to prevent stretching or distortion.',
      'Click "Resize Image", preview the output, and download it.',
    ],
    faqs: [
      {
        q: 'Does resizing reduce image quality?',
        a: 'Scaling down preserves sharpness well. Scaling an image up beyond its original dimensions can make it appear softer.',
      },
      {
        q: 'Can I change the file format while resizing?',
        a: 'Yes. You can keep the original format or export as PNG, JPG, or WebP.',
      },
      {
        q: 'Is my photo uploaded anywhere?',
        a: 'No. Resizing uses the HTML5 Canvas API right inside your browser.',
      },
    ],
  },
  {
    id: 'jpg-to-png',
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    description: 'Convert one or more JPG images to lossless PNG format.',
    category: 'images',
    icon: ArrowRightLeft,
    keywords: ['jpg', 'jpeg', 'png', 'convert', 'image', 'format', 'batch'],
    instructions: [
      'Select or drop one or more JPG/JPEG images.',
      'Click "Convert to PNG" to process all images in your browser.',
      'Download individual PNG files or download all at once as a ZIP.',
    ],
    faqs: [
      {
        q: 'Why is the converted PNG file larger than the JPG?',
        a: 'PNG uses lossless compression, which preserves every pixel without adding JPEG artifacts. That typically produces larger files for photographs.',
      },
      {
        q: 'Will converting JPG to PNG add transparency?',
        a: 'No. Existing JPG files do not contain transparency data, so the output will remain opaque.',
      },
      {
        q: 'Can I convert multiple files at once?',
        a: 'Yes. Add as many JPG images as you need and download them individually or bundled in a ZIP archive.',
      },
    ],
  },
  {
    id: 'png-to-jpg',
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    description: 'Convert PNG images to JPG with custom quality and background fill.',
    category: 'images',
    icon: ArrowRightLeft,
    keywords: ['png', 'jpg', 'jpeg', 'convert', 'image', 'transparency', 'background'],
    instructions: [
      'Select or drop one or more PNG images.',
      'Choose the JPG quality level and background color for transparent areas.',
      'Click "Convert to JPG" and download your converted files or ZIP.',
    ],
    faqs: [
      {
        q: 'What happens to transparent areas in a PNG?',
        a: 'JPG does not support transparency, so transparent pixels are filled with the background color you choose (white by default).',
      },
      {
        q: 'What quality setting should I use?',
        a: '85% to 92% keeps images looking crisp while reducing file size compared to lossless PNG.',
      },
      {
        q: 'Are my files kept private?',
        a: 'Yes. All conversions happen directly on your device in the browser.',
      },
    ],
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress JPG, PNG and WebP images to reduce file size quickly.',
    category: 'images',
    icon: ImageDown,
    keywords: ['image', 'compress', 'reduce', 'optimize', 'size', 'jpg', 'webp', 'photo'],
    instructions: [
      'Upload an image from your device.',
      'Adjust the compression quality slider and optionally set a maximum width.',
      'Choose JPG or WebP for the strongest file size reduction.',
      'Review the size comparison and download the compressed image.',
    ],
    faqs: [
      {
        q: 'Why does PNG compression sometimes not shrink the file?',
        a: 'PNG is lossless, so quality sliders only apply to lossy formats like JPG and WebP. Converting a large PNG photo to WebP or JPG usually achieves major savings.',
      },
      {
        q: 'Which format offers the smallest size?',
        a: 'WebP typically achieves smaller file sizes than JPG at comparable visual quality and works in all modern browsers.',
      },
      {
        q: 'Does compression run offline?',
        a: 'Yes. Once the page is loaded, image compression runs locally with zero server uploads.',
      },
    ],
  },

  // CALCULATORS
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    description: 'Find percentages, ratios, percent change and increase/decrease.',
    category: 'calculators',
    icon: Percent,
    keywords: ['percentage', 'percent', 'ratio', 'discount', 'increase', 'decrease', 'math'],
    instructions: [
      'Pick one of the four calculation modes: value of percent, percent of total, percentage change, or add/subtract percent.',
      'Enter your numbers in the input fields.',
      'View the exact result and formula breakdown immediately.',
    ],
    faqs: [
      {
        q: 'How is percentage change calculated?',
        a: 'Percentage change equals ((New Value − Old Value) ÷ |Old Value|) × 100. A positive result indicates an increase and a negative result indicates a decrease.',
      },
      {
        q: 'Can I use decimal and negative numbers?',
        a: 'Yes. All four modes support decimal values and show clean rounded results.',
      },
    ],
  },
  {
    id: 'gst-calculator',
    slug: 'gst-calculator',
    name: 'GST Calculator',
    description: 'Calculate GST exclusive or inclusive amounts with CGST/SGST split.',
    category: 'calculators',
    icon: Receipt,
    keywords: ['gst', 'tax', 'india', 'cgst', 'sgst', 'igst', 'vat', 'invoice', 'finance'],
    instructions: [
      'Choose whether your amount is GST Exclusive (add GST) or GST Inclusive (extract GST).',
      'Enter the amount and select a standard slab (0%, 5%, 12%, 18%, 28%) or a custom rate.',
      'Review the net price, total GST, CGST/SGST split, and final payable amount.',
    ],
    faqs: [
      {
        q: 'How do you remove GST from an inclusive price?',
        a: 'Divide the inclusive total by (1 + GST rate / 100) to get the base net amount. Subtract the net amount from the total to find the GST component.',
      },
      {
        q: 'How are CGST and SGST divided?',
        a: 'For intra-state supplies, total GST is split equally into CGST (50%) and SGST (50%). For inter-state supplies, the full rate is charged as IGST.',
      },
    ],
  },
  {
    id: 'emi-calculator',
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    description: 'Estimate monthly loan EMIs, total interest and repayment schedule.',
    category: 'calculators',
    icon: Calculator,
    keywords: ['emi', 'loan', 'interest', 'home loan', 'car loan', 'mortgage', 'finance', 'amortization'],
    instructions: [
      'Enter the loan principal amount and annual interest rate.',
      'Specify the repayment tenure in either years or months.',
      'Review your monthly EMI, principal vs interest breakdown, and yearly amortization table.',
    ],
    faqs: [
      {
        q: 'What formula is used to compute EMI?',
        a: 'Standard reducing-balance formula: EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where P is principal, r is monthly interest rate, and n is number of monthly installments.',
      },
      {
        q: 'What if the interest rate is 0%?',
        a: 'For a 0% interest loan, the EMI is simply the principal divided evenly across the total number of months.',
      },
    ],
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    name: 'Age Calculator',
    description: 'Calculate exact age in years, months, days and next birthday countdown.',
    category: 'calculators',
    icon: Calendar,
    keywords: ['age', 'birthday', 'dob', 'date of birth', 'years', 'months', 'days'],
    instructions: [
      'Select your date of birth.',
      'Keep "Age as of" set to today or choose a custom reference date.',
      'View your exact age breakdown, day of birth, total days lived, and next birthday countdown.',
    ],
    faqs: [
      {
        q: 'How are leap years and different month lengths handled?',
        a: 'Age is calculated calendar-by-calendar using actual month lengths (28, 29, 30, or 31 days) and UTC day differences for exact total day counts.',
      },
      {
        q: 'What if someone was born on February 29?',
        a: 'In non-leap years, the next birthday countdown uses March 1 as the rollover date.',
      },
    ],
  },
  {
    id: 'date-difference-calculator',
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    description: 'Measure exact duration between two dates in days, weeks and months.',
    category: 'calculators',
    icon: CalendarDays,
    keywords: ['date', 'difference', 'duration', 'days between', 'weekdays', 'weekends', 'calendar'],
    instructions: [
      'Select a start date and an end date.',
      'Optionally toggle "Include end date" to count both boundary days.',
      'See the breakdown in years, months, days, total weeks, weekdays, and weekends.',
    ],
    faqs: [
      {
        q: 'What does "Include end date" do?',
        a: 'It adds 1 full day to the duration so both the start and end dates are counted—useful for event schedules or leave calculations.',
      },
      {
        q: 'What if the start date is later than the end date?',
        a: 'The calculator automatically computes the positive duration between the two dates and notes that the order was swapped.',
      },
    ],
  },
  {
    id: 'cgpa-calculator',
    slug: 'cgpa-calculator',
    name: 'CGPA Calculator',
    description: 'Compute semester GPA/CGPA from credits and convert CGPA to percentage.',
    category: 'calculators',
    icon: GraduationCap,
    keywords: ['cgpa', 'gpa', 'sgpa', 'grades', 'credits', 'college', 'percentage', 'student'],
    instructions: [
      'Use the GPA/CGPA tab to add subjects or semesters with their credits and grade points.',
      'Click "Add Row" for more entries or remove rows you do not need.',
      'Switch to the "CGPA to %" tab to convert your CGPA using ×9.5, ×10, or a custom multiplier.',
    ],
    faqs: [
      {
        q: 'How is weighted CGPA calculated?',
        a: 'Multiply each subject or semester grade point by its credits, sum the results, and divide by the total credits.',
      },
      {
        q: 'Which CGPA-to-percentage formula should I use?',
        a: 'Different universities use different conversion rules (for example, CBSE uses CGPA × 9.5, while many colleges use CGPA × 10). Always verify your institution’s official formula.',
      },
    ],
  },
  {
    id: 'attendance-calculator',
    slug: 'attendance-calculator',
    name: 'Attendance Calculator',
    description: 'Check how many classes you can miss or must attend to hit your target.',
    category: 'calculators',
    icon: ClipboardCheck,
    keywords: ['attendance', 'bunk', 'classes', 'college', '75%', 'student', 'percentage'],
    instructions: [
      'Enter the total number of classes held so far and how many you attended.',
      'Choose your required attendance target (default 75%).',
      'See immediately whether you are on track, how many classes you can skip, or how many consecutive classes you must attend.',
    ],
    faqs: [
      {
        q: 'How is "classes you can miss" calculated?',
        a: 'We find the largest integer k such that Attended ÷ (Total + k) stays at or above your target percentage.',
      },
      {
        q: 'What if I am below the target percentage?',
        a: 'We calculate the smallest number of consecutive classes you need to attend so that (Attended + k) ÷ (Total + k) reaches your target.',
      },
    ],
  },

  // TEXT TOOLS
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, sentences, paragraphs, reading time and keyword density.',
    category: 'text',
    icon: AlignLeft,
    keywords: ['word', 'counter', 'count', 'reading time', 'sentences', 'paragraphs', 'writing'],
    instructions: [
      'Type or paste your text into the editor box.',
      'All counts update automatically as you edit.',
      'Review reading time, speaking time, and top keyword frequency below the editor.',
    ],
    faqs: [
      {
        q: 'How is reading time estimated?',
        a: 'Reading time assumes an average pace of 200 words per minute, and speaking time assumes 130 words per minute.',
      },
      {
        q: 'Is my pasted text stored anywhere?',
        a: 'No. Everything is analyzed in browser memory and disappears when you close or reset the page.',
      },
    ],
  },
  {
    id: 'character-counter',
    slug: 'character-counter',
    name: 'Character Counter',
    description: 'Track exact characters, bytes and common platform length limits.',
    category: 'text',
    icon: Hash,
    keywords: ['character', 'counter', 'length', 'bytes', 'seo', 'meta', 'twitter', 'sms'],
    instructions: [
      'Paste or type your text into the input area.',
      'Monitor character counts with and without spaces, plus UTF-8 byte size.',
      'Check live progress bars against common SEO and social media character limits.',
    ],
    faqs: [
      {
        q: 'Why can UTF-8 bytes be higher than character count?',
        a: 'Standard English ASCII letters take 1 byte each, while accented characters, non-Latin scripts, and emojis can take 2 to 4 bytes in UTF-8.',
      },
      {
        q: 'Which limits are included?',
        a: 'Common guidelines for SEO Meta Titles (60), Meta Descriptions (160), SMS segments (160), X/Twitter posts (280), and LinkedIn posts (3,000).',
      },
    ],
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    name: 'Case Converter',
    description: 'Transform text between UPPER, lower, Title, camelCase, snake_case and more.',
    category: 'text',
    icon: Type,
    keywords: ['case', 'uppercase', 'lowercase', 'title case', 'camelcase', 'snake_case', 'kebab-case'],
    instructions: [
      'Enter or paste your text into the input box.',
      'Click any case format button to convert immediately.',
      'Copy the converted output, download it as a .txt file, or send it back to the input.',
    ],
    faqs: [
      {
        q: 'Which programming cases are supported?',
        a: 'camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE are all supported alongside standard prose formats like Sentence case and Title Case.',
      },
      {
        q: 'Does Title Case handle small connecting words?',
        a: 'Yes. Words like "and", "of", "the", and "in" stay lowercase unless they are the first or last word.',
      },
    ],
  },
  {
    id: 'remove-extra-spaces',
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    description: 'Clean up duplicate spaces, blank lines, tabs and extra line breaks.',
    category: 'text',
    icon: Eraser,
    keywords: ['spaces', 'whitespace', 'trim', 'clean', 'blank lines', 'line breaks', 'format'],
    instructions: [
      'Paste messy text with extra spaces, tabs, or blank lines.',
      'Toggle the cleanup options you want to apply.',
      'Review how many characters were removed and copy or download the cleaned text.',
    ],
    faqs: [
      {
        q: 'Will this preserve paragraph line breaks?',
        a: 'Yes. Leave "Remove all line breaks" unchecked to keep separate lines intact while trimming extra spaces.',
      },
      {
        q: 'Can I convert tabs to single spaces?',
        a: 'Yes. Enable "Convert tabs to spaces" to normalize copied spreadsheet or code whitespace.',
      },
    ],
  },

  // DEVELOPER TOOLS
  {
    id: 'json-formatter',
    slug: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format, minify, sort keys and validate JSON with error details.',
    category: 'developer',
    icon: Braces,
    keywords: ['json', 'format', 'beautify', 'minify', 'validate', 'pretty', 'parser', 'dev'],
    instructions: [
      'Paste raw JSON into the input panel (or load the sample payload).',
      'Choose indentation (2 spaces, 4 spaces, or tabs) and optional key sorting.',
      'Click "Format JSON" or "Minify" to validate and transform your data.',
      'Copy the result or download it as a .json file.',
    ],
    faqs: [
      {
        q: 'Does it detect syntax errors?',
        a: 'Yes. If JSON is invalid, you get the exact parser error message along with the approximate line and column where the browser supports it.',
      },
      {
        q: 'Is my JSON data sent to an API?',
        a: 'Never. Parsing and formatting use the browser’s native JSON engine locally.',
      },
    ],
  },
  {
    id: 'base64-encoder-decoder',
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder/Decoder',
    description: 'Encode or decode UTF-8 text and convert files to Base64 data URLs.',
    category: 'developer',
    icon: Binary,
    keywords: ['base64', 'encode', 'decode', 'utf8', 'data url', 'binary', 'dev'],
    instructions: [
      'Pick Encode, Decode, or File to Base64 mode.',
      'Enter text (full UTF-8 and emoji support included) or choose a file.',
      'Toggle URL-safe Base64 if needed for JWTs or query strings.',
      'Copy or download the resulting string.',
    ],
    faqs: [
      {
        q: 'Does this support non-English text and emojis?',
        a: 'Yes. Encoding and decoding use TextEncoder and TextDecoder so all valid UTF-8 characters round-trip cleanly.',
      },
      {
        q: 'What is URL-safe Base64?',
        a: 'URL-safe Base64 replaces "+" with "-", "/" with "_", and trims trailing "=" padding so the value is safe inside URLs.',
      },
    ],
  },
  {
    id: 'url-encoder-decoder',
    slug: 'url-encoder-decoder',
    name: 'URL Encoder/Decoder',
    description: 'Encode/decode URL components and inspect query string parameters.',
    category: 'developer',
    icon: Link2,
    keywords: ['url', 'encode', 'decode', 'uri', 'percent encoding', 'query params', 'dev'],
    instructions: [
      'Choose Encode or Decode mode and select encodeURIComponent (recommended for values) or encodeURI (for full URLs).',
      'Paste your text or URL to transform it immediately.',
      'When a URL contains query parameters, inspect the parsed key-value table below.',
    ],
    faqs: [
      {
        q: 'When should I use encodeURIComponent vs encodeURI?',
        a: 'Use encodeURIComponent for individual query parameter values because it encodes characters like &, =, ?, and /. Use encodeURI when preserving the structure of a complete URL.',
      },
      {
        q: 'Why is "+" sometimes decoded as a space?',
        a: 'In form-encoded query strings (application/x-www-form-urlencoded), spaces are represented as "+". Toggle the option off if you want literal plus signs preserved.',
      },
    ],
  },
  {
    id: 'text-to-slug',
    slug: 'text-to-slug',
    name: 'Text to Slug',
    description: 'Convert headings and titles into clean, SEO-friendly URL slugs.',
    category: 'developer',
    icon: Link,
    keywords: ['slug', 'url', 'seo', 'permalink', 'kebab', 'generator', 'dev'],
    instructions: [
      'Type or paste an article title, product name, or heading.',
      'Customize separator (- or _), lowercase, stop-word removal, number removal, or max length.',
      'Copy the generated slug or preview it inside a sample URL path.',
    ],
    faqs: [
      {
        q: 'Are accented characters handled properly?',
        a: 'Yes. Diacritics like é, ü, and ñ are normalized to plain ASCII equivalents (e, u, n) so slugs remain clean and readable.',
      },
      {
        q: 'Should I use hyphens or underscores?',
        a: 'Hyphens (-) are widely recommended for readable, SEO-friendly URLs.',
      },
    ],
  },
];

export function getToolBySlug(slug) {
  return TOOLS.find((t) => t.slug === slug) || null;
}

export function getCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || null;
}

export function getToolsByCategory(categoryId) {
  return TOOLS.filter((t) => t.category === categoryId);
}

export function searchTools(query, categoryId = 'all') {
  const q = (query || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  const matches = TOOLS.filter((tool) => {
    if (categoryId && categoryId !== 'all' && tool.category !== categoryId) {
      return false;
    }
    if (terms.length === 0) return true;
    const cat = getCategoryById(tool.category);
    const haystack = [
      tool.name,
      tool.slug.replace(/-/g, ' '),
      tool.description,
      cat?.name || '',
      cat?.shortName || '',
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });

  if (terms.length === 0) return matches;

  return [...matches].sort((a, b) => {
    const score = (tool) => {
      const name = tool.name.toLowerCase();
      if (name === q) return 0;
      if (name.startsWith(q)) return 1;
      if (name.includes(q)) return 2;
      if (terms.every((term) => name.includes(term))) return 3;
      if (tool.keywords.some((kw) => kw.toLowerCase().includes(q))) return 4;
      return 5;
    };
    return score(a) - score(b);
  });
}
