import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { router } from './router'
import '@/shared/scss/index.scss'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 5 * 60 * 1000, // 5 минут кэш
			retry: 3,
		},
	},
})

ReactDOM.createRoot(document.getElementById('root')!).render(
	<QueryClientProvider client={queryClient}>
		<React.StrictMode>
			<RouterProvider router={router} />
		</React.StrictMode>
	</QueryClientProvider>,
)
