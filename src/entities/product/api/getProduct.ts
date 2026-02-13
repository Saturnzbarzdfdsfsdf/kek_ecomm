import type { IProduct } from '../model/type'

const BASE_URL = 'https://c6c5967d399af698.mokky.dev/pizzas'

export const getProduct = async (id: number): Promise<IProduct> => {
	const response = await fetch(`${BASE_URL}/${id}`)

	if (!response.ok) {
		throw new Error('Ошибка загрузки продукта')
	}

	return response.json()
}
