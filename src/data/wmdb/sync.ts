import { SyncDatabaseChangeSet, synchronize } from '@nozbe/watermelondb/sync';
import { database } from './database';
import { supabase } from '../../components/lib/supabase';

export default async function syncDB() {
    await synchronize({
        database,
        pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
            const { data, error } = await supabase.rpc('pull', {
                last_pulled_at: lastPulledAt,
            })

            if (error) {
                console.log(error)
            }

            const { changes, timestamp } = data as {
                changes: SyncDatabaseChangeSet
                timestamp: number
            }
            console.log(new Date(lastPulledAt!))

            console.log("pull changes678: ", data["changes"]["books"]);

            return { changes, timestamp }
        },
        pushChanges: async ({ changes, lastPulledAt }) => {
            // const { data: data1, error: error1 } = await supabase.auth.signInWithPassword({
            //     email: "user@example.com",
            //     password: "REDACTED_PASSWORD",
            // })
            // console.log("error1: ", error1)
            // console.log("error1: ", data1)
            // const { data, error } = await supabase.rpc('push', {
            //     "changes": changes,
            //     "last_pulled_at": lastPulledAt,
            //     "user_id": uid,
            // })

            let { data, error } = await supabase.rpc('push', {
                changes, 
                last_pulled_at: lastPulledAt, 
                // user_id: uid
            })
            if (error) console.error(error)
            else console.log(data)

            const { data: { session } } = await supabase.auth.getSession();
            console.log("Current User: ", session);
            console.log("data212345867: ", changes)
            // let user = await supabase.auth.getSession()
            console.log("user146577: ", session)
            if (error) {
                console.log("Push error:", error);
            }
        },
        // sendCreatedAsUpdated: true,
    })
}
