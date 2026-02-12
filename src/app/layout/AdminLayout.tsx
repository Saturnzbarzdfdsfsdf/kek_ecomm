import { Container } from '@/shared/ui'
import { Outlet } from 'react-router-dom'

export const AdminLayout = () => {
	return (
		<>
			<main>
				<Container>
					<h1>Admin Layout</h1>
				</Container>
				<Outlet />
			</main>
		</>
	)
}
