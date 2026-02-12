import styles from './Header.module.scss'
import { ActiveLink, Container } from '@/shared/ui'

export const Header = () => {
	return (
		<>
			<header className={styles.header}>
				<Container>
					<nav className={styles.nav}>
						<ActiveLink to='/'>Главная</ActiveLink>
						<ActiveLink to='/about'>О нас</ActiveLink>
						<ActiveLink to='/contacts'>Контакты</ActiveLink>
					</nav>
				</Container>
			</header>
		</>
	)
}
