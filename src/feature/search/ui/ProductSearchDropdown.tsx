import type { IProduct } from '@/entities/product/model/type'
import ProductPreviewItem from './ProductPreviewItem'
import styles from './ProductPreviewSearchInput.module.scss'

interface Props {
	products: IProduct[]
	isLoading: boolean
	onClose: () => void
}

export const ProductSearchDropdown = ({
	products,
	isLoading,
	onClose,
}: Props) => {
	if (isLoading) {
		return <div className={styles.dropdown}>Loading...</div>
	}

	if (!products.length) {
		return <div className={styles.dropdown}>Nothing found</div>
	}

	return (
		<div className={styles.dropdown}>
			{products.slice(0, 5).map(product => (
				<ProductPreviewItem
					key={product.id}
					product={product}
					onClick={onClose}
				/>
			))}
		</div>
	)
}
