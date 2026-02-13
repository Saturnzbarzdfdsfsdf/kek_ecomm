// features/products/model/useProductGroupApi.ts
import { usePaginationStore } from './usePaginationStore'
import { useProductsFilterStore } from './useProductsFilterStore'
import { useProducts } from '@/entities/product/hooks'

export const useProductGroupApi = () => {
	// Берем состояние из стора
	const { currentPage, itemsPerPage, setPage } = usePaginationStore()
	const { sort, search } = useProductsFilterStore()

	// Запрашиваем данные
	const { data, isLoading, isPlaceholderData } = useProducts({
		page: currentPage,
		limit: itemsPerPage,
		sort,
		search,
	})
	

	const products = data?.items || []
	const totalPages = data?.meta?.total_pages || 1

	return {
		products,
		totalPages,
		currentPage,
		setPage,
		isLoading,
		isPlaceholderData,
	}
}
