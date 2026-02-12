import { useState } from 'react'
import { useProducts } from '@/entities/product/api'

import { Pagination } from '@/shared/ui/Pagination'
import { ProductCard } from '@/entities/product'

import styles from './ProductGroup.module.scss'

const ITEMS_PER_PAGE = 4
const INITIAL_PAGE = 1

export const ProductGroup = () => {
	const [currentPage, setCurrentPage] = useState(INITIAL_PAGE)

	// Просто передаем параметры на бэкенд
	const { data, isLoading, isPlaceholderData } = useProducts(
		currentPage,
		ITEMS_PER_PAGE,
	)

	const products = data?.items || []
	const totalPages = data?.meta?.total_pages || 1

	if (isLoading && !isPlaceholderData) {
		return <div>Загрузка...</div>
	}

	return (
		<div className={styles.wrapper}>
			<div className={styles.group}>
				{products.map(product => (
					<ProductCard key={product.id} {...product} />
				))}
			</div>

			<div className={styles.pagination}>
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={setCurrentPage}
				/>
			</div>
		</div>
	)
}
