import { Model } from "@nozbe/watermelondb";
import { useDatabase } from "@nozbe/watermelondb/react";
import { useObservableState, useSubscription } from "observable-hooks";
import { useState, useMemo } from "react";
import { TableNames } from "../data/wmdb/enums/TableNames";
import { database } from "../data/wmdb/database";
import { switchMap, of } from "rxjs";

export const useDatabaseItem = <T extends Model>(
    tableName: TableNames,
    itemId: string
): T | null => {
    const database = useDatabase();  // Ensure context is available
    const [data, setData] = useState<T | null>(null);
    const a = database.get<T>(tableName).find(itemId);

    const observableQuery = useMemo(() => {
        if (!itemId){
            // console.log("NO VALID ID")
            return of(null);
        }
        return database.get<T>(tableName).findAndObserve(itemId);
        // return database.get<T>(tableName).findAndObserve(itemId).pipe(switchMap((data) => data.observe()));
    }, [database, tableName, itemId]);

    
    // useSubscription(observableQuery, setData);
    const result = useObservableState(observableQuery, null);

     // Check if the result is null and log an error
    if (!result) {
        // console.error(`Record ${tableName}#${itemId} not found`);
    }

    return result;
    // return data;
};

export default useDatabaseItem;