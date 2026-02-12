import { useQuery } from '@tanstack/react-query'
import type { ApiResponse } from '../model/type'

export const useProducts = (page: number, limit: number) =>
	useQuery<ApiResponse>({
		queryKey: ['products', page, limit],
		queryFn: async () => {
			const res = await fetch(
				`https://c6c5967d399af698.mokky.dev/pizzas?page=${page}&limit=${limit}`,
			)
			if (!res.ok) throw new Error('Ошибка загрузки')
			const data = await res.json()

			// ✅ Проверяем структуру ответа
			console.log('API Response:', data)

			return data // data = { meta: {...}, items: [...] }
		},
		placeholderData: previousData => previousData,
	})
