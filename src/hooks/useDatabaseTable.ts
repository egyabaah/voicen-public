import { useState, useMemo, useEffect } from 'react';
import { Q, Model } from '@nozbe/watermelondb';
import { useDatabase } from '@nozbe/watermelondb/react';
import { useSubscription } from 'observable-hooks';
import { TableNames } from '../data/wmdb/enums/TableNames';


const useDatabaseTable = <T extends Model>(tableName: TableNames, query: Q.Clause[] = []): T[] => {
  const database = useDatabase();
  const [data, setData] = useState<T[]>([]);

  const memoizedQuery = useMemo(() => query, [JSON.stringify(query)]);

  const observableQuery = useMemo(() => {
    return database.get<T>(tableName).query(...memoizedQuery).observe();
  }, [database, tableName, memoizedQuery]);

  useEffect(() => {
    const subscription = observableQuery.subscribe((records) => {
      setData(records);

      // Subscribe to changes in each record
      const recordSubscriptions = records.map((record) =>
        record.observe().subscribe((updatedRecord) => {
          setData((prevData) =>
            prevData.map((item) => (item.id === updatedRecord.id ? updatedRecord : item))
          );
        })
      );

      return () => {
        recordSubscriptions.forEach((sub) => sub.unsubscribe());
      };
    });

    return () => subscription.unsubscribe();
  }, [observableQuery]);

  return data;
};

export default useDatabaseTable;

