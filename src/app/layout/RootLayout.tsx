import { Header } from '@/widgets/header'
import { Outlet } from 'react-router-dom'

export const RootLayout = () => {
	return (
		<>
			<Header />
			<main>
				<Outlet />
			</main>
		</>
	)
}
