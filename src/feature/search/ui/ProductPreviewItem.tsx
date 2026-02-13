import { Link } from 'react-router-dom'
import type { IProduct } from '@/entities/product/model/type'
import styles from './ProductPreviewSearchInput.module.scss'

interface Props {
	product: IProduct
	onClick: () => void
}

const ProductPreviewItem = ({ product, onClick }: Props) => {
	return (
		<Link
			to={`/product/${product.id}`}
			onClick={onClick}
			className={styles.item}
		>
			<div className={styles.imageWrapper}>
				<img
					src={product.imageUrl}
					alt={product.title}
					width={48}
					height={48}
					className={styles.image}
				/>
			</div>

			<div className={styles.content}>
				<p className={styles.title}>{product.title}</p>
			</div>
		</Link>
	)
}

export default ProductPreviewItem
