const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
  'do', 'does', 'did', 'it', 'its', 'this', 'that', 'these', 'those', 'as', 'not', 'your',
  'you', 'we', 'our', 'they', 'their', 'i', 'me', 'my',
]);

export function analyzeText(text) {
  const safe = text || '';
  const characters = safe.length;
  const charactersNoSpaces = safe.replace(/\s/g, '').length;
  const bytes = new TextEncoder().encode(safe).length;

  const trimmed = safe.trim();
  const wordsArr = trimmed ? trimmed.match(/\S+/g) || [] : [];
  const words = wordsArr.length;

  const sentences = trimmed
    ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
    : 0;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;

  const lines = safe === '' ? 0 : safe.split('\n').length;

  const letters = (safe.match(/[a-zA-Z]/g) || []).length;
  const digits = (safe.match(/\d/g) || []).length;
  const spaces = (safe.match(/\s/g) || []).length;
  const punctuation = Math.max(0, characters - letters - digits - spaces);

  // Average reading speed ~200 wpm, speaking ~130 wpm
  const readingMinutes = words / 200;
  const speakingMinutes = words / 130;

  // Keyword frequency
  const freq = {};
  const cleanedWords = safe.toLowerCase().match(/[a-z0-9]+/g) || [];
  for (const w of cleanedWords) {
    if (w.length < 3 || STOP_WORDS.has(w)) continue;
    freq[w] = (freq[w] || 0) + 1;
  }
  const topKeywords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word, count]) => ({
      word,
      count,
      density: words > 0 ? (count / words) * 100 : 0,
    }));

  return {
    characters,
    charactersNoSpaces,
    bytes,
    words,
    sentences,
    paragraphs,
    lines,
    letters,
    digits,
    spaces,
    punctuation,
    readingMinutes,
    speakingMinutes,
    topKeywords,
  };
}

export function formatReadingTime(minutes) {
  if (!minutes || minutes <= 0) return '0 sec';
  const totalSeconds = Math.ceil(minutes * 60);
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
}

function splitIntoWords(text) {
  return (text || '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

const SMALL_TITLE_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet',
]);

export function convertCase(text, type) {
  if (!text) return '';
  switch (type) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title': {
      return text
        .toLowerCase()
        .split(/(\s+)/)
        .map((token, idx, arr) => {
          if (/^\s+$/.test(token)) return token;
          const isFirst = idx === 0 || /^\n/.test(arr[idx - 1] || '');
          const isLast = idx === arr.length - 1;
          if (!isFirst && !isLast && SMALL_TITLE_WORDS.has(token)) return token;
          return token.charAt(0).toUpperCase() + token.slice(1);
        })
        .join('');
    }
    case 'sentence':
      return text
        .toLowerCase()
        .replace(/(^\s*[a-z])|([.!?]\s+[a-z])|(\n\s*[a-z])/g, (match) => match.toUpperCase());
    case 'camel': {
      const words = splitIntoWords(text);
      return words
        .map((w, i) =>
          i === 0
            ? w.toLowerCase()
            : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join('');
    }
    case 'pascal': {
      const words = splitIntoWords(text);
      return words
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join('');
    }
    case 'snake':
      return splitIntoWords(text)
        .map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''))
        .filter(Boolean)
        .join('_');
    case 'kebab':
      return splitIntoWords(text)
        .map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''))
        .filter(Boolean)
        .join('-');
    case 'constant':
      return splitIntoWords(text)
        .map((w) => w.toUpperCase().replace(/[^A-Z0-9]/g, ''))
        .filter(Boolean)
        .join('_');
    case 'alternating': {
      let toggle = false;
      return text
        .split('')
        .map((ch) => {
          if (!/[a-zA-Z]/.test(ch)) return ch;
          toggle = !toggle;
          return toggle ? ch.toLowerCase() : ch.toUpperCase();
        })
        .join('');
    }
    default:
      return text;
  }
}

export function cleanSpaces(
  text,
  {
    collapseSpaces = true,
    trimLines = true,
    removeBlankLines = true,
    removeLineBreaks = false,
    tabsToSpaces = true,
  } = {}
) {
  let out = text || '';

  if (tabsToSpaces) {
    out = out.replace(/\t+/g, ' ');
  }

  out = out.replace(/\r\n/g, '\n');

  if (removeLineBreaks) {
    out = out.replace(/\n+/g, ' ');
  } else {
    out = out
      .split('\n')
      .map((line) => {
        let l = line;
        if (collapseSpaces) l = l.replace(/ {2,}/g, ' ');
        if (trimLines) l = l.trim();
        return l;
      })
      .join('\n');

    if (removeBlankLines) {
      out = out
        .split('\n')
        .filter((line) => line.trim() !== '')
        .join('\n');
    }
  }

  if (collapseSpaces) {
    out = out.replace(/ {2,}/g, ' ');
  }

  if (trimLines) {
    out = out.trim();
  }

  return out;
}
