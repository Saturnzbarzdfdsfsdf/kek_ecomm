import { ProductSort } from '@/feature/products/ui/filters'

import styles from './SideBar.module.scss'

export const SideBar = () => {
	return (
		<div className={styles.sideBar}>
			<div className={styles.wrapper}>
				<ProductSort />
			</div>
		</div>
	)
}
