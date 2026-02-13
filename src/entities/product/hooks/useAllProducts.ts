import { useQuery } from '@tanstack/react-query'
import { getAllProducts } from '../api/getAllProducts'

export const useAllProducts = () =>
	useQuery({
		queryKey: ['all-products'],
		queryFn: getAllProducts,
		staleTime: 5 * 60 * 1000,
	})
