import { Model } from "@nozbe/watermelondb";
import { useDatabase } from "@nozbe/watermelondb/react";
import { useSubscription } from "observable-hooks";
import { useState, useMemo } from "react";
import { TableNames } from "../data/wmdb/enums/TableNames";

export const useDatabaseItem = <T extends Model>(
    tableName: TableNames,
    itemId: string
): T | null => {
    const database = useDatabase();  // Ensure context is available
    const [data, setData] = useState<T | null>(null);
    const a = database.get<T>(tableName).find(itemId);

    const observableQuery = useMemo(() => {
        return database.get<T>(tableName).findAndObserve(itemId);
    }, [database, tableName, itemId]);

    useSubscription(observableQuery, setData);

    return data;
};

export default useDatabaseItem;