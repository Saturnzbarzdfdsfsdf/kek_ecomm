import { Pagination } from '@/shared/ui/Pagination'
import { ProductCard } from '@/entities/product'

import { useProductGroupApi } from '../model/useProductGroupApi'

import styles from './ProductGroup.module.scss'

export const ProductGroup = () => {
	
	const {
		products,
		totalPages,
		currentPage,
		setPage,
		isLoading,
		isPlaceholderData,
	} = useProductGroupApi()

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
					onPageChange={setPage}
				/>
			</div>
		</div>
	)
}
