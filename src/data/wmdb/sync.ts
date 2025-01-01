import { SyncDatabaseChangeSet, synchronize } from '@nozbe/watermelondb/sync';
import { database } from './database';
import { supabase } from '@/src/services/supabase/supabase';

export default async function syncDB() {
    await synchronize({
        database,
        pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
            const { data, error } = await supabase.rpc('pull', {
                last_pulled_at: lastPulledAt || 0,
                // last_pulled_at: 0,
            })
            // console.log("last pulled: ", lastPulledAt)

            if (error) {
                console.log(error)
            }

            // console.log(data.changes)

            const { changes, timestamp } = data as {
                changes: SyncDatabaseChangeSet
                timestamp: number
            }
            // console.log(new Date(lastPulledAt!))

            // console.log("pull changes87: ", changes["books"]);

            return { changes, timestamp }
        },
        pushChanges: async ({ changes, lastPulledAt }) => {
            // console.log("PUSH: ", changes["books"])
            let { data, error } = await supabase.rpc('push', {
                changes, 
                last_pulled_at: lastPulledAt, 
                // user_id: uid
            })
            if (error) console.error(error)
            // else console.log(data)

            const { data: { session } } = await supabase.auth.getSession();
            // let user = await supabase.auth.getSession()
            if (error) {
                console.log("Push error:", error);
            }
        },
        // sendCreatedAsUpdated: true,
    })
}
