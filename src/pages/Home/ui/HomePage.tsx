import { Container } from '@/shared/ui'
import { ProductGroup } from '@/feature/products/ui/ProductGroup'

import styles from './HomePage.module.scss'

const HomePage = () => {
	return (
		<main className={styles.home}>
			<Container>
				<div className={styles.wrapper}>
					<h1 className={styles.title}>HomePage</h1>
					<ProductGroup />
				</div>
			</Container>
		</main>
	)
}

export default HomePage
