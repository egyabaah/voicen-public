import { createContext, useContext, useState, useEffect, useRef } from "react";
import { database } from "@/src/data/wmdb/database";
import { skip, filter, debounceTime } from "rxjs";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import { addEventListener } from "@react-native-community/netinfo";
import syncDB from "@/src/data/wmdb/sync";
import { supabase } from "@/src/services/supabase/supabase";
import { RealtimeChannel } from "@supabase/supabase-js";
import { Alert } from "react-native";

type TSyncProviderValue = {
    isSyncing: boolean;
    sync: () => Promise<void>;
}
const SyncContext = createContext<TSyncProviderValue>({ isSyncing: false, sync: () => Promise.resolve() });
function useSync() {
    return useContext(SyncContext);
}

function SyncProvider({ children }: { children: React.ReactNode }) {
    const [isSyncing, setIsSyncing] = useState(false);
    const isSyncingRef = useRef(false);

    async function sync() {
        console.log("Syncing...", isSyncingRef.current);
        if (isSyncingRef.current === false) {
            try {
                isSyncingRef.current = true;
                console.log("Syncing...");
                setIsSyncing(true);
                await syncDB(); // Perform the actual sync
            } catch (error) {
                console.error("Error during sync:", error);
            } finally {
                setIsSyncing(false);
                isSyncingRef.current = false;
            }
        }
    }

    useEffect(() => {
        const subscription = database
            .withChangesForTables(Object.values(TableNames))
            .pipe(
                skip(1),
                // ignore records simply becoming `synced`
                filter(
                    (changes): changes is NonNullable<typeof changes> =>
                        changes !== null &&
                        !changes.every(change => change.record.syncStatus === 'synced'),
                ),
                // debounce to avoid syncing in the middle of related actions
                debounceTime(1000),
            )
            .subscribe(async () => await sync());
        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        // Trigger sync on network reachability
        const unsubscribe = addEventListener(async (state) => {
            if (state.isInternetReachable) {
                console.log("Internet reachable, triggering sync.");
                try {
                    await sync();
                } catch (error) {
                    console.error("Error syncing on network reachability:", error);
                }
            }
        });

        return () => unsubscribe();
    }, []);

    useEffect(()=>{
        // supabase.storage.from("documents/user_id").upload("id.pdf", )
        
        // const tables = ['books', 'library', 'library_books', 'notes', 'pronounciation_dictionary'];
        const tables = ['user_changes'];
        const channel = supabase.channel('db-changes')
        setupSupabaseChannel(channel, tables, sync);
        channel.subscribe();
        // supabase
        // .channel('todos')
        // .on("postgres_changes", { event: '*', schema: 'public'}, ()=>{
        //     Alert.alert("New book", "Supabase added new book!")
        // })
        // .subscribe()
        
        return () => {
            channel.unsubscribe()
            .then((value) => console.log("Unsubscribed from supabase channel: ", value))
            .catch((error) => console.error("Error unsubscribing from supabase channel: ", error));
        }
    }, [])

    function setupSupabaseChannel(channel: RealtimeChannel, tables: string[], syncCallback: () => Promise<void>) {
        tables.forEach((table) => {
            channel.on(
                'postgres_changes',
                { event: '*', schema: 'public', table },
                async (payload) => {
                    // console.log(`${table.toUpperCase()}: `, payload);
                    await syncCallback();
                }
            );
        });
    }

    const value = {
        isSyncing,
        sync,
    };

    return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export { SyncContext, SyncProvider, useSync };