import { NavLink, type NavLinkProps } from 'react-router-dom'

import styles from './ActiveLink.module.scss'

export const ActiveLink = (props: NavLinkProps) => {
	return (
		<NavLink
			{...props}
			className={({ isActive }) =>
				`${styles.link} ${isActive ? styles.active : styles.inactive}`
			}
		/>
	)
}
