const DATABASE_NAME = 'docflow-pdf-library';
const DATABASE_VERSION = 1;
const STORE_NAME = 'documents';

function createId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `${Date.now()}-${crypto.getRandomValues(new Uint32Array(2)).join('-')}`;
}

export interface StoredPdf {
  id: string;
  name: string;
  size: number;
  type: string;
  createdAt: number;
  lastOpenedAt: number;
  blob: Blob;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('Your browser does not support local file storage.'));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('lastOpenedAt', 'lastOpenedAt');
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Local storage could not be opened.'));
    request.onblocked = () => reject(new Error('Close other Docflow tabs and try again.'));
  });
}

function completeTransaction(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('Local storage failed.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('Local storage was cancelled.'));
  });
}

export async function savePdf(file: File): Promise<StoredPdf> {
  const database = await openDatabase();
  const now = Date.now();
  const storedDocument: StoredPdf = {
    id: createId(),
    name: file.name,
    size: file.size,
    type: 'application/pdf',
    createdAt: now,
    lastOpenedAt: now,
    blob: file,
  };

  try {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(storedDocument);
    await completeTransaction(transaction);
    return storedDocument;
  } finally {
    database.close();
  }
}

export async function listPdfs(): Promise<StoredPdf[]> {
  const database = await openDatabase();

  try {
    const documents = await new Promise<StoredPdf[]>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result as StoredPdf[]);
      request.onerror = () => reject(request.error ?? new Error('Saved files could not be read.'));
    });

    return documents.sort((a, b) => b.lastOpenedAt - a.lastOpenedAt);
  } finally {
    database.close();
  }
}

export async function markPdfOpened(storedDocument: StoredPdf): Promise<StoredPdf> {
  const updatedDocument = { ...storedDocument, lastOpenedAt: Date.now() };
  const database = await openDatabase();

  try {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(updatedDocument);
    await completeTransaction(transaction);
    return updatedDocument;
  } finally {
    database.close();
  }
}

export async function deletePdf(id: string): Promise<void> {
  const database = await openDatabase();

  try {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).delete(id);
    await completeTransaction(transaction);
  } finally {
    database.close();
  }
}

export async function isPdf(file: File): Promise<boolean> {
  const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  return String.fromCharCode(...header) === '%PDF-';
}
