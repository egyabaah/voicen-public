import { Model } from "@nozbe/watermelondb";
import { useDatabase } from "@nozbe/watermelondb/react";
import { useObservableState, useSubscription } from "observable-hooks";
import { useState, useMemo } from "react";
import { TableNames } from "../data/wmdb/enums/TableNames";
import { database } from "../data/wmdb/database";
import { switchMap } from "rxjs";

export const useDatabaseItem = <T extends Model>(
    tableName: TableNames,
    itemId: string
): T | null => {
    const database = useDatabase();  // Ensure context is available
    const [data, setData] = useState<T | null>(null);
    const a = database.get<T>(tableName).find(itemId);

    const observableQuery = useMemo(() => {
        return database.get<T>(tableName).findAndObserve(itemId);
        // return database.get<T>(tableName).findAndObserve(itemId).pipe(switchMap((data) => data.observe()));
    }, [database, tableName, itemId]);

    // return useObservableState(observableQuery, data);
    // useSubscription(observableQuery, setData);
    return useObservableState(observableQuery, data);

    return data;
};

export default useDatabaseItem;