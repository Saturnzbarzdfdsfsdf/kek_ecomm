import { useParams } from 'react-router-dom'
import { useProduct } from '@/entities/product/hooks'

import { Container } from '@/shared/ui'

import styles from './ProductPage.module.scss'

const ProductPage = () => {
	const { id } = useParams() 
	const productId = id ? Number(id) : undefined 
	
	const { data: product, isLoading } = useProduct(productId)

	if (isLoading) return <div>Загрузка...</div>
	if (!product) return <div>Товар не найден</div>

	return (
		<main className={styles.contacts}>
			<Container>
				<div>
					<h1>{product.title}</h1>
					<img src={product.imageUrl} alt={product.title} />
					<p>Цена: {product.price}</p>
				</div>
			</Container>
		</main>
	)
}

export default ProductPage
