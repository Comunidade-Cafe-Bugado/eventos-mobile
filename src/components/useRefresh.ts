import { useState } from 'react'

/** Atualização por gesto: o indicador só aparece quando a pessoa puxou a lista. */
export function useRefresh(...refetches: (() => Promise<unknown>)[]) {
  const [refreshing, setRefreshing] = useState(false)
  const onRefresh = () => {
    setRefreshing(true)
    void Promise.allSettled(refetches.map((refetch) => refetch())).then(() => setRefreshing(false))
  }
  return { refreshing, onRefresh }
}
