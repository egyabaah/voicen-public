import { useState, useMemo } from 'react';
import { Q, Model } from '@nozbe/watermelondb';
import { useDatabase } from '@nozbe/watermelondb/react';
import { useSubscription } from 'observable-hooks';
import { TableNames } from '../data/wmdb/enums/TableNames';

const useDatabaseTable = <T extends Model>(
  tableName: TableNames,
  query: Q.Clause[] = []
): T[] => {
  const database = useDatabase();  // Ensure context is available
  const [data, setData] = useState<T[]>([]);

  const memoizedQuery = useMemo(() => query, [JSON.stringify(query)]);

  const observableQuery = useMemo(() => {
    return database.get<T>(tableName).query(...memoizedQuery).observe();
  }, [database, tableName, memoizedQuery]);

  useSubscription(observableQuery, setData);

  // useEffect(() => {
  //   const subscription = observableQuery.subscribe(setData);
  //   return () => subscription.unsubscribe();
  // }, [observableQuery]);

  return data;
};


export default useDatabaseTable;
