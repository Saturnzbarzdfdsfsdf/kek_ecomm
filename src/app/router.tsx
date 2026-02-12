import { createBrowserRouter } from 'react-router-dom'

import { RootLayout } from './layout/RootLayout'

import { HomePage } from '@/pages/Home'
import { AboutPage } from '@/pages/AboutPage'
import { ContactsPage } from '@/pages/ContactsPage'

import { AdminLayout } from './layout/AdminLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProductPage } from '@/pages/ProductPage'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />, // ← ЛАЙАУТ ИЗ APP
		children: [
			{
				index: true,
				element: <HomePage />, // ← СТРАНИЦА ИЗ PAGES
			},
			{
				path: 'about',
				element: <AboutPage />, // ← СТРАНИЦА ИЗ PAGES
			},
			{
				path: 'contacts',
				element: <ContactsPage />, // ← СТРАНИЦА ИЗ PAGES
			},
			{
				path: '/product/:id', // Динамический параметр :id
				element: <ProductPage />,
			},
		],
	},
	{
		path: 'admin',
		element: <AdminLayout />,
		children: [
			{
				index: true,
				element: <DashboardPage />,
			},
		],
	},
])
