import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/getProducts'
import type { IProductsParams, ApiResponse } from '../model/type'

export const useProducts = (params: IProductsParams) =>
	useQuery<ApiResponse>({
		queryKey: ['products', params],
		queryFn: () => getProducts(params),
		placeholderData: previous => previous,
		staleTime: 1000 * 50,
	})
