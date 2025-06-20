import { Model } from "@nozbe/watermelondb";
import { useDatabase } from "@nozbe/watermelondb/react";
import { useState, useEffect } from "react";
import { TableNames } from "../data/wmdb/enums/TableNames";
import { useSelector } from 'react-redux';
import { selectIsResettingDatabase } from '@/src/state/redux/auth/authSlice';

export const useDatabaseItem = <T extends Model>(
    tableName: TableNames,
    itemId: string
): T | null => {
    const database = useDatabase();
    const [data, setData] = useState<T | null>(null);
    const isResettingDatabase = useSelector(selectIsResettingDatabase);

    useEffect(() => {
        if (!itemId || isResettingDatabase) {
            setData(null);
            return;
        }

        let subscription: any;

        const fetchData = async () => {
            try {
                const item = await database.get<T>(tableName).find(itemId);
                setData(item);

                // Observe changes
                subscription = database.get<T>(tableName)
                    .findAndObserve(itemId)
                    .subscribe((updatedItem) => {
                        // console.log("Item updated:", updatedItem);
                        // console.log("Item updated:............................");
                        
                        setData(Object.assign(Object.create(Object.getPrototypeOf(updatedItem)), updatedItem));
                        // updatedItem.
                    });

            } catch (error) {
                console.error(`Error fetching ${tableName}#${itemId}:`, error);
                setData(null);
            }
        };

        fetchData();

        // Cleanup subscription
        return () => {
            if (subscription) subscription.unsubscribe();
        };

    }, [database, tableName, itemId, isResettingDatabase]);

    return data;
};

export default useDatabaseItem;