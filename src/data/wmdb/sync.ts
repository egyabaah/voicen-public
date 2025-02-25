import { SyncDatabaseChangeSet, synchronize } from '@nozbe/watermelondb/sync';
import { database } from './database';
import { supabase } from '@/src/services/supabase/supabase';

export default async function syncDB() {
    try {

        await synchronize({
            database,
            pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
                const { data, error } = await supabase.rpc('pull', {
                    last_pulled_at: lastPulledAt || 0,
                    // last_pulled_at: 0,
                })
    
                if (error) {
                    console.log(error)
                    throw error;
                }
                // console.log(data.changes)
    
                const { changes, timestamp } = data as {
                    changes: SyncDatabaseChangeSet
                    timestamp: number
                }
    
                return { changes, timestamp }
            },
            pushChanges: async ({ changes, lastPulledAt }) => {
                let { data, error } = await supabase.rpc('push', {
                    changes, 
                    last_pulled_at: lastPulledAt, 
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
        console.log("WMDB SYNC: ", err);
        throw err;
    }
}
