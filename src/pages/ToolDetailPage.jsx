import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getToolBySlug } from '../data/tools';
import { ToolLayout } from '../components/ToolLayout';
import { NotFoundPage } from './NotFoundPage';

// Document Tools
import { MergePdfTool } from '../tools/MergePdfTool';
import { SplitPdfTool } from '../tools/SplitPdfTool';
import { CompressPdfTool } from '../tools/CompressPdfTool';
import { PdfToImagesTool } from '../tools/PdfToImagesTool';

// Image Tools
import { ImageResizerTool } from '../tools/ImageResizerTool';
import { ImageConverterTool } from '../tools/ImageConverterTool';
import { ImageCompressorTool } from '../tools/ImageCompressorTool';

// Calculators
import { PercentageCalculatorTool } from '../tools/PercentageCalculatorTool';
import { GstCalculatorTool } from '../tools/GstCalculatorTool';
import { EmiCalculatorTool } from '../tools/EmiCalculatorTool';
import { AgeCalculatorTool } from '../tools/AgeCalculatorTool';
import { DateDifferenceTool } from '../tools/DateDifferenceTool';
import { CgpaCalculatorTool } from '../tools/CgpaCalculatorTool';
import { AttendanceCalculatorTool } from '../tools/AttendanceCalculatorTool';

// Text Tools
import { WordCounterTool } from '../tools/WordCounterTool';
import { CharacterCounterTool } from '../tools/CharacterCounterTool';
import { CaseConverterTool } from '../tools/CaseConverterTool';
import { RemoveExtraSpacesTool } from '../tools/RemoveExtraSpacesTool';

// Developer Tools
import { JsonFormatterTool } from '../tools/JsonFormatterTool';
import { Base64Tool } from '../tools/Base64Tool';
import { UrlEncoderTool } from '../tools/UrlEncoderTool';
import { SlugGeneratorTool } from '../tools/SlugGeneratorTool';

function renderToolComponent(slug) {
  switch (slug) {
    // Document Tools
    case 'merge-pdf':
      return <MergePdfTool />;
    case 'split-pdf':
      return <SplitPdfTool />;
    case 'compress-pdf':
      return <CompressPdfTool />;
    case 'pdf-to-images':
      return <PdfToImagesTool />;

    // Image Tools
    case 'image-resizer':
      return <ImageResizerTool />;
    case 'jpg-to-png':
      return (
        <ImageConverterTool
          fromLabel="JPG"
          toLabel="PNG"
          targetMime="image/png"
          accept="image/jpeg,.jpg,.jpeg"
        />
      );
    case 'png-to-jpg':
      return (
        <ImageConverterTool
          fromLabel="PNG"
          toLabel="JPG"
          targetMime="image/jpeg"
          accept="image/png,.png"
        />
      );
    case 'image-compressor':
      return <ImageCompressorTool />;

    // Calculators
    case 'percentage-calculator':
      return <PercentageCalculatorTool />;
    case 'gst-calculator':
      return <GstCalculatorTool />;
    case 'emi-calculator':
      return <EmiCalculatorTool />;
    case 'age-calculator':
      return <AgeCalculatorTool />;
    case 'date-difference-calculator':
      return <DateDifferenceTool />;
    case 'cgpa-calculator':
      return <CgpaCalculatorTool />;
    case 'attendance-calculator':
      return <AttendanceCalculatorTool />;

    // Text Tools
    case 'word-counter':
      return <WordCounterTool />;
    case 'character-counter':
      return <CharacterCounterTool />;
    case 'case-converter':
      return <CaseConverterTool />;
    case 'remove-extra-spaces':
      return <RemoveExtraSpacesTool />;

    // Developer Tools
    case 'json-formatter':
      return <JsonFormatterTool />;
    case 'base64-encoder-decoder':
      return <Base64Tool />;
    case 'url-encoder-decoder':
      return <UrlEncoderTool />;
    case 'text-to-slug':
      return <SlugGeneratorTool />;

    default:
      return null;
  }
}

export function ToolDetailPage({ isFavorite, onToggleFavorite, onRecordRecent }) {
  const { slug } = useParams();
  const tool = getToolBySlug(slug);

  useEffect(() => {
    if (tool && onRecordRecent) {
      onRecordRecent(tool.id);
    }
  }, [tool, onRecordRecent]);

  if (!tool) {
    return <NotFoundPage />;
  }

  return (
    <ToolLayout
      tool={tool}
      isFavorite={isFavorite(tool.id)}
      onToggleFavorite={onToggleFavorite}
      isToolFavorite={isFavorite}
    >
      {renderToolComponent(tool.slug)}
    </ToolLayout>
  );
}
