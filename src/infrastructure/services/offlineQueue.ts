/**
 * Cola offline simple basada en AsyncStorage.
 * Guarda drafts que no pudieron enviarse por falta de conexión
 * y los reintenta cuando se recupera la señal.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ReportDraft } from '../../domain/types/report';

const QUEUE_KEY = 'tendido:offline_queue';

export interface QueuedDraft {
  clientId: string;
  draft: ReportDraft;
  queuedAt: string;
}

/** Error especial lanzado cuando el draft se guardó offline en lugar de enviarse. */
export class OfflineQueuedError extends Error {
  constructor() {
    super('Guardado en cola offline.');
    this.name = 'OfflineQueuedError';
  }
}

async function readQueue(): Promise<QueuedDraft[]> {
  try {
    const raw = await AsyncStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as QueuedDraft[]) : [];
  } catch {
    return [];
  }
}

async function writeQueue(queue: QueuedDraft[]): Promise<void> {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

/** Añade un draft a la cola offline. */
export async function enqueue(draft: ReportDraft): Promise<string> {
  const clientId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const queue = await readQueue();
  queue.push({ clientId, draft, queuedAt: new Date().toISOString() });
  await writeQueue(queue);
  return clientId;
}

/** Devuelve todos los drafts pendientes. */
export async function getPending(): Promise<QueuedDraft[]> {
  return readQueue();
}

/** Elimina un draft de la cola una vez enviado con éxito. */
export async function dequeue(clientId: string): Promise<void> {
  const queue = await readQueue();
  await writeQueue(queue.filter((item) => item.clientId !== clientId));
}

/** Número de drafts pendientes. */
export async function pendingCount(): Promise<number> {
  const queue = await readQueue();
  return queue.length;
}
