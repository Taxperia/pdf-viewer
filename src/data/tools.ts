import type { LucideIcon } from 'lucide-react';
import {
  Combine,
  Scissors,
  Minimize2,
  FileText,
  FilePlus2,
  PencilLine,
  PenLine,
  ShieldCheck,
  LockOpen,
  RotateCw,
  Stamp,
  ScanText,
} from 'lucide-react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  popular?: boolean;
}

export const tools: Tool[] = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Combine multiple PDFs into one document',
    icon: Combine,
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description: 'Extract pages or split a PDF into parts',
    icon: Scissors,
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Reduce file size while keeping quality',
    icon: Minimize2,
    popular: true,
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert PDF into editable Word documents',
    icon: FileText,
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Convert Word, Excel & PPT to PDF',
    icon: FilePlus2,
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF',
    description: 'Add text, images, and annotations to PDFs',
    icon: PencilLine,
    popular: true,
  },
  {
    id: 'sign-pdf',
    name: 'Sign PDF',
    description: 'Sign documents or request e-signatures',
    icon: PenLine,
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    description: 'Add a password and encrypt your file',
    icon: ShieldCheck,
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    description: 'Remove password protection from a PDF',
    icon: LockOpen,
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    description: 'Rotate all or selected pages permanently',
    icon: RotateCw,
  },
  {
    id: 'watermark-pdf',
    name: 'Add Watermark',
    description: 'Stamp text or image watermarks on pages',
    icon: Stamp,
  },
  {
    id: 'ocr-pdf',
    name: 'OCR PDF',
    description: 'Turn scanned PDFs into searchable text',
    icon: ScanText,
  },
];
