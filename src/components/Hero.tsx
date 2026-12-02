import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  HardDrive,
  ShieldCheck,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  deletePdf,
  isPdf,
  listPdfs,
  markPdfOpened,
  savePdf,
  type StoredPdf,
} from '@/lib/pdfStorage';

function formatBytes(bytes: number) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const unit = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** unit;
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${units[unit]}`;
}

function formatDate(timestamp: number) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(timestamp);
}

export function Hero() {
  const [isDragging, setIsDragging] = useState(false);
  const [documents, setDocuments] = useState<StoredPdf[]>([]);
  const [activeDocument, setActiveDocument] = useState<StoredPdf | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const viewerUrl = useMemo(
    () => (activeDocument ? URL.createObjectURL(activeDocument.blob) : null),
    [activeDocument],
  );

  useEffect(() => {
    return () => {
      if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    };
  }, [viewerUrl]);

  useEffect(() => {
    listPdfs()
      .then(setDocuments)
      .catch((error: unknown) => {
        setMessage({
          type: 'error',
          text: error instanceof Error ? error.message : 'Saved files could not be loaded.',
        });
      })
      .finally(() => setIsLoading(false));
  }, []);

  const openDocument = useCallback(async (storedDocument: StoredPdf) => {
    setActiveDocument(storedDocument);
    setMessage(null);
    window.setTimeout(() => {
      document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);

    try {
      const updated = await markPdfOpened(storedDocument);
      setActiveDocument(updated);
      setDocuments((current) => [updated, ...current.filter((item) => item.id !== updated.id)]);
    } catch {
      setMessage({ type: 'error', text: 'The PDF opened, but its recent-file date was not saved.' });
    }
  }, []);

  const handleFiles = useCallback(async (fileList: FileList | null) => {
    if (!fileList?.length) return;

    setIsSaving(true);
    setMessage(null);

    try {
      const selectedFiles = Array.from(fileList);
      const savedDocuments: StoredPdf[] = [];
      let invalidCount = 0;

      for (const file of selectedFiles) {
        if (!(await isPdf(file))) {
          invalidCount += 1;
          continue;
        }
        savedDocuments.push(await savePdf(file));
      }

      if (!savedDocuments.length) {
        setMessage({ type: 'error', text: 'Choose a valid PDF file. The file content was not a PDF.' });
        return;
      }

      setDocuments((current) => [...savedDocuments, ...current]);
      setActiveDocument(savedDocuments[0]);
      setMessage({
        type: invalidCount ? 'error' : 'success',
        text: invalidCount
          ? `${savedDocuments.length} PDF saved; ${invalidCount} invalid file skipped.`
          : `${savedDocuments.length} PDF saved on this device.`,
      });
      window.setTimeout(() => {
        document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    } catch (error) {
      setMessage({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'The PDF could not be saved. Check your browser storage permission.',
      });
    } finally {
      setIsSaving(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }, []);

  const handleDelete = useCallback(
    async (storedDocument: StoredPdf) => {
      try {
        await deletePdf(storedDocument.id);
        setDocuments((current) => current.filter((item) => item.id !== storedDocument.id));
        if (activeDocument?.id === storedDocument.id) setActiveDocument(null);
        setMessage({ type: 'success', text: `${storedDocument.name} removed from this device.` });
      } catch (error) {
        setMessage({
          type: 'error',
          text: error instanceof Error ? error.message : 'The file could not be removed.',
        });
      }
    },
    [activeDocument?.id],
  );

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);
      void handleFiles(event.dataTransfer.files);
    },
    [handleFiles],
  );

  return (
    <main>
      <section id="open" className="relative overflow-hidden border-b border-ink-200/70 bg-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral-50 opacity-70 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-medium text-ink-600">
              <ShieldCheck size={14} className="text-coral-500" aria-hidden="true" />
              Private, on-device PDF viewer
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Open and keep your PDFs in one place
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-600 sm:text-lg">
              View PDFs instantly. Your files stay in this browser and remain available when you return.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-3xl">
            <div
              onDrop={handleDrop}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                if (event.currentTarget === event.target) setIsDragging(false);
              }}
              className={`relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors duration-200 ${
                isDragging
                  ? 'border-coral-400 bg-coral-50'
                  : 'border-ink-300 bg-ink-50/60 hover:border-coral-300 hover:bg-coral-50/30'
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-soft-md">
                <UploadCloud size={28} className="text-coral-500" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold text-ink-800">Drop PDF files here</p>
                <p className="mt-1 text-sm text-ink-500">or choose one or more files from your device</p>
              </div>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => inputRef.current?.click()}
                className="rounded-xl bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors duration-150 hover:bg-coral-600 focus-ring disabled:cursor-wait disabled:opacity-60"
              >
                {isSaving ? 'Saving PDFs…' : 'Choose PDF files'}
              </button>
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                multiple
                className="sr-only"
                onChange={(event) => void handleFiles(event.target.files)}
                aria-label="Choose PDF files"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-500">
              <HardDrive size={14} className="text-ink-400" aria-hidden="true" />
              Files never leave your device. Saved copies use your browser&apos;s local storage.
            </div>

            {message && (
              <div
                className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                  message.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
                role={message.type === 'error' ? 'alert' : 'status'}
              >
                {message.type === 'success' ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                )}
                <span className="flex-1">{message.text}</span>
                <button
                  type="button"
                  onClick={() => setMessage(null)}
                  className="rounded p-0.5 opacity-60 hover:opacity-100 focus-ring"
                  aria-label="Dismiss message"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {activeDocument && viewerUrl && (
        <section id="viewer" className="scroll-mt-20 border-b border-ink-200 bg-ink-100 px-4 py-6 sm:px-6">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft-lg">
            <div className="flex flex-col gap-3 border-b border-ink-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-ink-900">{activeDocument.name}</h2>
                <p className="mt-0.5 text-xs text-ink-500">{formatBytes(activeDocument.size)} · saved locally</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:bg-ink-50 focus-ring"
                >
                  <FolderOpen size={15} aria-hidden="true" />
                  Open another
                </button>
                <a
                  href={viewerUrl}
                  download={activeDocument.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:bg-ink-50 focus-ring"
                >
                  <Download size={15} aria-hidden="true" />
                  Download
                </a>
                <a
                  href={viewerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-coral-500 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-coral-600 focus-ring"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  New tab
                </a>
              </div>
            </div>
            <iframe
              key={activeDocument.id}
              src={`${viewerUrl}#view=FitH&toolbar=1`}
              title={`${activeDocument.name} PDF viewer`}
              className="h-[70vh] min-h-[520px] w-full bg-ink-200"
            />
          </div>
        </section>
      )}

      <section id="recent" className="scroll-mt-20 border-b border-ink-200 bg-white">
        <div className="mx-auto max-w-[1000px] px-6 py-14 lg:py-16">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900">Saved PDFs</h2>
              <p className="mt-1 text-sm text-ink-600">Reopen files you saved in this browser.</p>
            </div>
            {documents.length > 0 && (
              <span className="text-xs font-medium text-ink-500">
                {documents.length} {documents.length === 1 ? 'document' : 'documents'}
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="rounded-xl border border-ink-200 bg-ink-50 px-5 py-8 text-center text-sm text-ink-500">
              Loading saved PDFs…
            </div>
          ) : documents.length === 0 ? (
            <div className="rounded-xl border border-dashed border-ink-300 bg-ink-50 px-5 py-10 text-center">
              <FileText size={28} className="mx-auto text-ink-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-ink-700">No saved PDFs yet</p>
              <p className="mt-1 text-sm text-ink-500">Files you open will appear here automatically.</p>
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {documents.map((storedDocument) => (
                <li key={storedDocument.id}>
                  <div className="group flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-3 shadow-soft transition-colors hover:border-coral-200">
                    <button
                      type="button"
                      onClick={() => void openDocument(storedDocument)}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left focus-ring"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-coral-50 text-coral-600">
                        <FileText size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink-800">{storedDocument.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-ink-500">
                          {formatBytes(storedDocument.size)} · {formatDate(storedDocument.lastOpenedAt)}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(storedDocument)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-ring"
                      aria-label={`Remove ${storedDocument.name}`}
                    >
                      <Trash2 size={17} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
