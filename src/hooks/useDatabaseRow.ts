import { useMemo } from 'react'

import { Clause } from '@nozbe/watermelondb/QueryDescription'
import { useObservableState } from 'observable-hooks'
import { TableNames } from '../data/wmdb/enums/TableNames'
import { Model } from '@nozbe/watermelondb'
import { database } from '../data/wmdb/database'
import { BookFields } from '../data/wmdb/enums/ModelFields'
import { TTableConfig } from '../data/wmdb/types/TableConfig'

export const useDatabaseRows = <T extends TableNames>(
  tableName: T,
  _query: Clause[] = [],
  _observableColumns: TTableConfig[T]['columnNames'] = [],
) => {
  const observableColumns = useMemo(() => _observableColumns, [_observableColumns.join(',')])
  const query = useMemo(() => _query, [JSON.stringify(_query)])

  const observable = useMemo(
    () => database
      .get<TTableConfig[T]['model']>(tableName)
      .query(query)
      .observeWithColumns(observableColumns),
    [tableName, observableColumns, query],
  )

  return useObservableState(observable, []) as TTableConfig[T]['value']
}