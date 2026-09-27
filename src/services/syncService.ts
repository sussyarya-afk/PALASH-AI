/**
 * PALASH AI — Sync Service (Mock)
 *
 * Manages offline-to-online data synchronization.
 * Future: syncs with FastAPI backend via batch API calls.
 */
import { sleep } from '@/lib/utils';
import {
  getPendingSyncItems,
  removeSyncItem,
  queueSync,
} from '@/lib/indexedDB';
import type { SyncQueueItem, SyncQueueItemType } from '@/types';

export interface SyncStatus {
  isOnline: boolean;
  pendingItems: number;
  lastSyncedAt: string | null;
  isSyncing: boolean;
}

let lastSyncedAt: string | null =
  localStorage.getItem('palash_last_synced_at');

export function getSyncStatus(): SyncStatus {
  return {
    isOnline: navigator.onLine,
    pendingItems: 0, // updated dynamically
    lastSyncedAt,
    isSyncing: false,
  };
}

/**
 * Add an item to the offline sync queue.
 */
export async function addToSyncQueue(
  type: SyncQueueItemType,
  data: unknown,
): Promise<void> {
  const item: SyncQueueItem = {
    id: `sync_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type,
    data,
    createdAt: new Date().toISOString(),
    retryCount: 0,
  };
  await queueSync(item);
}

/**
 * MOCK sync — simulates uploading pending items to the server.
 * Future: calls POST /api/sync/batch
 */
export async function syncPendingData(
  onProgress?: (completed: number, total: number) => void,
): Promise<{ synced: number; failed: number }> {
  const pending = await getPendingSyncItems();
  let synced = 0;
  let failed = 0;

  for (let i = 0; i < pending.length; i++) {
    const item = pending[i];
    try {
      // Simulate network call
      await sleep(200);

      // In real implementation: await apiRequest('/sync/batch', { method: 'POST', body: JSON.stringify([item]) });

      await removeSyncItem(item.id);
      synced++;
    } catch {
      failed++;
    }
    onProgress?.(i + 1, pending.length);
  }

  if (synced > 0) {
    lastSyncedAt = new Date().toISOString();
    localStorage.setItem('palash_last_synced_at', lastSyncedAt);
  }

  return { synced, failed };
}

export async function getPendingCount(): Promise<number> {
  const items = await getPendingSyncItems();
  return items.length;
}
