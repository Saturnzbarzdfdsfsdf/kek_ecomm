import type { ApiResponse, IProductsParams } from '../model/type'

const BASE_URL = 'https://c6c5967d399af698.mokky.dev/pizzas'

export const getProducts = async (
	params: IProductsParams,
): Promise<ApiResponse> => {
	const query = new URLSearchParams()

	query.append('page', String(params.page))
	query.append('limit', String(params.limit))

	if (params.sort) {
		query.append('sortBy', params.sort)
	}
	if (params.category) query.append('category', params.category)

	if (params.search?.trim()) {
		query.append('title', `*${params.search.trim()}`)
	}

	const response = await fetch(`${BASE_URL}?${query.toString()}`)

	if (!response.ok) {
		throw new Error('Ошибка загрузки продуктов')
	}

	return response.json()
}
