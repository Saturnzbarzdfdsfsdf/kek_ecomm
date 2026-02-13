import type { IProduct, IProductsParams } from '../model/type'
import { getProducts } from './getProducts'

export const getAllProducts = async (): Promise<IProduct[]> => {
	const params: IProductsParams = {
		page: 1,
		limit: 1000, //костыль, чтобы получить все продукты
	}

	const response = await getProducts(params)
	return response.items
}
