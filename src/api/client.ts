import { QueryClient, useMutation, useQuery, type DefaultError, type QueryFunction, type QueryKey, type UseMutationOptions, type UseQueryOptions } from "@tanstack/react-query";
import axios from "axios";

const client = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: import.meta.env.VITE_API_REQUEST_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
});

const defaultQueryFn: QueryFunction = async ({ queryKey }) => {
    const { data } = await client.get(queryKey[0] as string);
    return data;
  };

const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        queryFn: defaultQueryFn,
      },
    },
  });
  
  const useAPIQuery = <
  TQueryFnData = unknown,
  TError = DefaultError,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>,
) => {
  return useQuery<TQueryFnData, TError, TData, TQueryKey>(options);
};



const useAPIMutation = <
  TData = unknown,
  TError = DefaultError,
  TVariables = void,
  TContext = unknown,
>(
  options: Omit<UseMutationOptions<TData, TError, TVariables, TContext>, 'mutationFn'> & {
    mutationFn: UseMutationOptions<TData, TError, TVariables, TContext>['mutationFn'];
  }
) => {
  return useMutation<TData, TError, TVariables, TContext>(options);
};

export { queryClient, client, useAPIQuery, useAPIMutation };