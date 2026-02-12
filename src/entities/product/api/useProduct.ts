// entities/product/api/useProduct.ts
import { useQuery } from '@tanstack/react-query'
import type { IProduct } from '../model/type'

export const useProduct = (id: number) =>
	useQuery<IProduct>({
		queryKey: ['product', id],
		queryFn: async () => {
			const res = await fetch(`https://c6c5967d399af698.mokky.dev/pizzas/${id}`)
			if (!res.ok) throw new Error('Ошибка загрузки товара')
			return res.json()
		},
		staleTime: 5 * 60 * 1000, // 5 минут кэша
	})
