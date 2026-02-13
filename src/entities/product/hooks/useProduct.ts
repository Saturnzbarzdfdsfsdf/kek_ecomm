import { useQuery } from '@tanstack/react-query'
import { getProduct } from '../api/getProduct'
import type { IProduct } from '../model/type'

export const useProduct = (id?: number) =>
	useQuery<IProduct>({
		queryKey: ['product', id],
		queryFn: () => getProduct(id as number),
		enabled: !isNaN(Number(id)),
		staleTime: 5 * 60 * 1000,
	})
