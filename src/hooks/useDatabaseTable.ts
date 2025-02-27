import { useState, useMemo, useEffect, useRef } from 'react';
import { Q, Model } from '@nozbe/watermelondb';
import { useDatabase } from '@nozbe/watermelondb/react';
import { useSubscription } from 'observable-hooks';
import { TableNames } from '../data/wmdb/enums/TableNames';


const useDatabaseTable = <T extends Model>(tableName: TableNames, query: Q.Clause[] = []): T[] => {
  const database = useDatabase();
  const [data, setData] = useState<T[]>([]);
  const isInitialRef = useRef(true);

  const memoizedQuery = useMemo(() => query, [JSON.stringify(query)]);

  const observableQuery = useMemo(() => {
    return database.get<T>(tableName).query(...memoizedQuery).observe();
  }, [database, tableName, memoizedQuery]);

  useEffect(() => {
    const subscription = observableQuery.subscribe((records) => {
      setData(records);
      isInitialRef.current = true;

      // Subscribe to changes in each record
      const recordSubscriptions = records.map((record) =>
        record.observe().subscribe((updatedRecord) => {
          // Fixes `Warning: Maximum update depth exceeded.` by not updating data 
          // when record observer is initialized
          if (!isInitialRef.current){
            // console.log(isInitialRef.current);
            setData((prevData) =>
              prevData.map((item) => (item.id === updatedRecord.id ? updatedRecord : item))
            );
          }
        })
      );
      isInitialRef.current = false;

      return () => {
        recordSubscriptions.forEach((sub) => sub.unsubscribe());
      };
    });

    return () => subscription.unsubscribe();
  }, [observableQuery]);

  return data;
};

export default useDatabaseTable;

