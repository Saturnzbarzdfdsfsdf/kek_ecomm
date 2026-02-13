import { Container } from '@/shared/ui'
import { ProductGroup } from '@/feature/products/ui/ProductGroup'
import { Search } from '@/feature/search'
import { SideBar } from '@/widgets/SideBar/ui/SideBar'

import styles from './HomePage.module.scss'

const HomePage = () => {
	return (
		<main className={styles.home}>
			<Container>
				<div className={styles.wrapper}>
					<h1 className={styles.title}>HomePage</h1>
					<div className={styles.wrapper__search}>
						<Search />
						<SideBar />
					</div>
					<ProductGroup />
				</div>
			</Container>
		</main>
	)
}

export default HomePage
