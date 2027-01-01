import { SyncDatabaseChangeSet, synchronize } from '@nozbe/watermelondb/sync';
import { database } from './database';
import { supabase } from '@/src/services/supabase/supabase';

let isSyncing = false; 
export default async function syncDB() {
    if (isSyncing) {
        return;
    }
    isSyncing = true;
    try {

        await synchronize({
            database,
            pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
                const {data: data1, error: error1} = await supabase.auth.getSession();
                if(!data1.session) {
                    throw new Error("No session found")
                }
                const { data, error } = await supabase.rpc('pull', {
                    last_pulled_at: lastPulledAt || 0,
                    // last_pulled_at: 0,
                })
    
                if (error) {
                    throw error;
                }
    
                const { changes, timestamp } = data as {
                    changes: SyncDatabaseChangeSet
                    timestamp: number
                }
    
                return { changes, timestamp }
            },
            pushChanges: async ({ changes, lastPulledAt }) => {
                let { data, error } = await supabase.rpc('push', {
                    changes, 
                    last_pulled_at: lastPulledAt || 0,
                    // last_pulled_at: lastPulledAt, 
                    // user_id: uid
                })
                if (error) {
                    console.error(error)
                    throw error;
                }
            },
            // sendCreatedAsUpdated: true,
        })
    } catch (err) {
        throw err;
    } finally {
        isSyncing = false;
    }
}

// Add a function to check sync status
export function isSyncInProgress() {
    return isSyncing;
}
