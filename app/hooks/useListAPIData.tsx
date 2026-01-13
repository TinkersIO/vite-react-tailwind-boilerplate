import { useEffect, useMemo, useState } from 'react'
import type { ListAPIResponse } from '../types/apiCommon'

type FunctionWithArgs<T extends (...args: any[]) => unknown> = [T, ...Parameters<T>]

export const useListAPIData = (apiCallback: FunctionWithArgs<(...args: any[]) => any>) => {
  const [records, setRecords] = useState<Array<Record<string, string>>>([])
  const [totalRecords, setTotalRecords] = useState<number>(0)
  const [data, setData] = useState<ListAPIResponse>()
  const [error, setError] = useState<any>()

  // Create a stable reference using JSON.stringify for deep comparison
  const apiFunction = apiCallback[0]
  const serializedArgs = JSON.stringify(apiCallback.slice(1))

  const stableCallback = useMemo(
    () => ({
      fn: apiFunction,
      args: JSON.parse(serializedArgs),
    }),
    [apiFunction, serializedArgs]
  )

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data: ListAPIResponse = (await stableCallback.fn(
          ...stableCallback.args
        )) as ListAPIResponse
        setRecords(data.data.records)
        setTotalRecords(data.data.totalRecords)
        setData(data)
      } catch (e: any) {
        setError(e)
      }
    }

    fetchData()
  }, [stableCallback])

  return { records, totalRecords, data, error }
}
