import { useParams } from 'react-router-dom'
import { useProduct } from '@/entities/product/api'

import { Container } from '@/shared/ui'

import styles from './ProductPage.module.scss'

const ProductPage = () => {
	const { id } = useParams() // Получаем id из URL
	const { data: product, isLoading } = useProduct(Number(id))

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
