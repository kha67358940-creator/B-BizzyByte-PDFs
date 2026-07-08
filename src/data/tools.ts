import { 
  FileText, Merge, Scissors, Trash2, Database, Layers, RotateCw, 
  Binary, FileEdit, FileCode, Archive, FileImage, Type, Download, 
  Upload, Sparkles, Scale, RefreshCw, FileSearch, Speech, ShieldAlert,
  Image, FileUp, Cpu, Sliders, LayoutGrid
} from "lucide-react";

export interface Tool {
  id: string;
  name: string;
  category: "pdf-ops" | "pdf-to-any" | "any-to-pdf" | "image-audio";
  icon: any;
  description: string;
  badge?: string;
  status?: "ready" | "beta";
  placeholderText?: string;
  acceptedFiles: string;
  optionsTemplate?: "resize" | "compress" | "rotate" | "watermark" | "speech" | "number" | "text" | "reorder" | "generic";
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: any;
}

export const CATEGORIES: Category[] = [
  {
    id: "pdf-ops",
    name: "PDF Organization",
    description: "Merge, split, crop, protect, and organize your PDF configurations.",
    icon: Layers
  },
  {
    id: "any-to-pdf",
    name: "Convert to PDF",
    description: "Transform Word, Excel, images, HTML, and raw data into perfect PDF documents.",
    icon: FileUp
  },
  {
    id: "pdf-to-any",
    name: "Export from PDF",
    description: "Convert PDFs into high-quality images, clean text grids, XML elements, and documents.",
    icon: Download
  },
  {
    id: "image-audio",
    name: "Image & Audio Utilities",
    description: "Optimize, compress, resize digital assets, and transcribe speech to text.",
    icon: Image
  }
];

export const TOOLS: Tool[] = [
  // --- Category: pdf-ops ---
  {
    id: "compress-pdf",
    name: "Compress PDF",
    category: "pdf-ops",
    icon: Scale,
    description: "Reduce PDF file size without sacrificing rendering quality. Optimizes image streams and embedded resource vectors.",
    badge: "Popular",
    acceptedFiles: ".pdf",
    optionsTemplate: "compress"
  },
  {
    id: "merge-pdf",
    name: "Merge PDF",
    category: "pdf-ops",
    icon: Merge,
    description: "Combine multiple PDF documents into a single fluid file. Easily arrange and sequence individual segments.",
    badge: "Core",
    acceptedFiles: ".pdf",
    optionsTemplate: "reorder"
  },
  {
    id: "split-pdf",
    name: "Split PDF",
    category: "pdf-ops",
    icon: Scissors,
    description: "Divide a multi-page document into independent chunks. Extract page ranges or save every single page as a standalone file.",
    acceptedFiles: ".pdf",
    optionsTemplate: "text"
  },
  {
    id: "remove-pages",
    name: "Remove Pages",
    category: "pdf-ops",
    icon: Trash2,
    description: "Prune your document by discarding specific page offsets. Keep only what serves your core objective.",
    acceptedFiles: ".pdf",
    optionsTemplate: "text"
  },
  {
    id: "extract-pages",
    name: "Extract Pages",
    category: "pdf-ops",
    icon: FileSearch,
    description: "Weave specific pages into a customized sub-document while conserving the original's layout hierarchy.",
    acceptedFiles: ".pdf",
    optionsTemplate: "text"
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF",
    category: "pdf-ops",
    icon: RotateCw,
    description: "Adjust portrait/landscape orientations for individual target sheets or the entire layout structure.",
    acceptedFiles: ".pdf",
    optionsTemplate: "rotate"
  },
  {
    id: "add-page-numbers",
    name: "Add Page Numbers",
    category: "pdf-ops",
    icon: Binary,
    description: "Overlay customizable page markers, Roman numerals, or counters seamlessly at the headers or footers.",
    acceptedFiles: ".pdf",
    optionsTemplate: "number"
  },
  {
    id: "add-watermark",
    name: "Add Watermark",
    category: "pdf-ops",
    icon: ShieldAlert,
    description: "Protect intellectual ownership with semi-transparent typography stamps or corporate watermark stamps.",
    acceptedFiles: ".pdf",
    optionsTemplate: "watermark"
  },
  {
    id: "ocr-pdf",
    name: "OCR PDF",
    category: "pdf-ops",
    icon: Sparkles,
    description: "Decode scanned ink text into indexable, copy-pasteable data layers with optical character recognition algorithms.",
    badge: "Smart",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },

  // --- Category: any-to-pdf ---
  {
    id: "word-to-pdf",
    name: "Word to PDF",
    category: "any-to-pdf",
    icon: FileText,
    description: "Re-flow Microsoft Word documents (.docx) into standardized, publication-ready PDF formats without layout shifts.",
    acceptedFiles: ".docx, .doc",
    optionsTemplate: "generic"
  },
  {
    id: "excel-to-pdf",
    name: "Excel to PDF",
    category: "any-to-pdf",
    icon: Database,
    description: "Format Microsoft Excel worksheets (.xlsx) into clean, printable, landscape-oriented PDF reports.",
    acceptedFiles: ".xlsx, .xls",
    optionsTemplate: "generic"
  },
  {
    id: "html-to-pdf",
    name: "HTML to PDF",
    category: "any-to-pdf",
    icon: FileCode,
    description: "Convert raw HTML code blocks, styled markup, or responsive website screenshots directly into structural vector PDFs.",
    acceptedFiles: ".html, .htm",
    optionsTemplate: "generic"
  },
  {
    id: "jpg-to-pdf",
    name: "JPG to PDF",
    category: "any-to-pdf",
    icon: FileImage,
    description: "Compile and stitch JPEG static photos together to assemble unified multi-page PDF albums in moments.",
    acceptedFiles: ".jpg, .jpeg",
    optionsTemplate: "generic"
  },
  {
    id: "png-to-pdf",
    name: "PNG to PDF",
    category: "any-to-pdf",
    icon: FileImage,
    description: "Wrap high-contrast portable network graphics (PNG) files into lightweight, printable vector-bound PDF sheets.",
    acceptedFiles: ".png",
    optionsTemplate: "generic"
  },
  {
    id: "webp-to-pdf",
    name: "WEBP to PDF",
    category: "any-to-pdf",
    icon: FileImage,
    description: "Package highly optimized modern raw WEBP image streams into standard document layouts effortlessly.",
    acceptedFiles: ".webp",
    optionsTemplate: "generic"
  },
  {
    id: "text-to-pdf",
    name: "TEXT to PDF",
    category: "any-to-pdf",
    icon: Type,
    description: "Format simple markdown arrays, code logs, or raw plaintext (.txt) inputs into structured fonts in a PDF wrapper.",
    acceptedFiles: ".txt",
    optionsTemplate: "generic"
  },
  {
    id: "xml-to-pdf",
    name: "XML to PDF",
    category: "any-to-pdf",
    icon: FileCode,
    description: "Format hierarchical XML entities, config states, and structured attributes into logical PDF report pages.",
    acceptedFiles: ".xml",
    optionsTemplate: "generic"
  },
  {
    id: "json-to-pdf",
    name: "JSON to PDF",
    category: "any-to-pdf",
    icon: FileCode,
    description: "Format nested JSON parameters, schema elements, or microservices data exports into clean, readable PDF logs.",
    acceptedFiles: ".json",
    optionsTemplate: "generic"
  },

  // --- Category: pdf-to-any ---
  {
    id: "pdf-to-word",
    name: "PDF to Word",
    category: "pdf-to-any",
    icon: FileText,
    description: "Reconstruct raster and vector PDFs into fully editable Microsoft Word formats, restoring paragraph feeds and tables.",
    badge: "Beta",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-xml",
    name: "PDF to XML",
    category: "pdf-to-any",
    icon: FileCode,
    description: "Deconstruct your PDF's text coordinates and structural nodes back to structured XML hierarchies and tags.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-zip",
    name: "PDF to ZIP",
    category: "pdf-to-any",
    icon: Archive,
    description: "Extract every page of your PDF file as separate assets and compress them neatly into a single ZIP locker.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-webp",
    name: "PDF to WEBP",
    category: "pdf-to-any",
    icon: FileImage,
    description: "Convert multi-page documents to highly optimized modern WEBP images, ready for speedy server loading.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-text",
    name: "PDF to TEXT",
    category: "pdf-to-any",
    icon: Type,
    description: "Scrape and export clean textual strings out of your PDF pages, shedding layout and image baggage completely.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-jpg",
    name: "PDF to JPG",
    category: "pdf-to-any",
    icon: FileImage,
    description: "Convert pages of a PDF document into standard JPEG photographs with high fidelity and contrast tuning.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-png",
    name: "PDF to PNG",
    category: "pdf-to-any",
    icon: FileImage,
    description: "Render PDF frames to lossless PNG formats with support for background alpha channel transparency.",
    badge: "Core",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },
  {
    id: "pdf-to-html",
    name: "PDF to HTML",
    category: "pdf-to-any",
    icon: FileCode,
    description: "Transform static documents into fully responsive HTML divisions and structured stylesheets.",
    acceptedFiles: ".pdf",
    optionsTemplate: "generic"
  },

  // --- Category: image-audio ---
  {
    id: "image-resizer",
    name: "Image Resizer",
    category: "image-audio",
    icon: Sliders,
    description: "Instantly adjust width and height constraints of digital assets. Choose pixel dimensions while preserving exact ratios.",
    acceptedFiles: ".png, .jpg, .jpeg, .webp",
    optionsTemplate: "resize"
  },
  {
    id: "image-compressor",
    name: "Image Compressor",
    category: "image-audio",
    icon: Cpu,
    description: "Optimize digital snapshots or illustrations to minimize disk space. Drastically reduces web size payloads.",
    badge: "Popular",
    acceptedFiles: ".png, .jpg, .jpeg, .webp",
    optionsTemplate: "compress"
  },
  {
    id: "speech-to-text",
    name: "Speech to Text",
    category: "image-audio",
    icon: Speech,
    description: "Transcribe live microphone sound or uploaded audio formats into accurate, clean plaintext sentences in your browser.",
    status: "ready",
    acceptedFiles: ".mp3, .wav, .ogg, audio/*",
    optionsTemplate: "speech"
  }
];
