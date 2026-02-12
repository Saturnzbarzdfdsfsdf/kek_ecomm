// import type { IProduct } from '../model/type'
import { Link } from 'react-router-dom'
import type { IProductCardProps } from '../model/type'
import styles from './ProductCard.module.scss'

export const ProductCard = ({
	id,
	imageUrl,
	title,
	sizes,
	price,
}: IProductCardProps) => {
	return (
		<Link to={`/product/${id}`} className={styles.cardLink}>
			<div className={styles.card}>
				<div className={styles.card__img_wrapper}>
					<img src={imageUrl} alt='Фото' className={styles.card__img} />
				</div>

				<div className={styles.card__wrapper_desc}>
					<h3>{title}</h3>
					<p>Размер пиццы: {sizes[0]} см</p>
					<span>Цена: {price}</span>
				</div>
			</div>
		</Link>
	)
}
