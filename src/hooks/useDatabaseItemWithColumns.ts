import { useMemo } from 'react';
import { Model } from '@nozbe/watermelondb';
import { useObservableState } from 'observable-hooks';
import { TableNames } from '../data/wmdb/enums/TableNames';
import { TTableConfig } from '../data/wmdb/types/TableConfig';
import { database } from '../data/wmdb/database';

export const useDatabaseItemWithColumns = <T extends TableNames>(
  tableName: T,
  itemId: string,
  observableColumns: TTableConfig[T]["columnNames"][] = [] // Specify columns to observe
): TTableConfig[T]["model"] | null => {

  const observable = useMemo(() => {
    return database
      .get<TTableConfig[T]["model"]>(tableName)
      .findAndObserve(itemId).
    //   .observeWithColumns(observableColumns);
  }, [database, tableName, itemId, observableColumns.join(',')]);

  return useObservableState(observable, null);
};