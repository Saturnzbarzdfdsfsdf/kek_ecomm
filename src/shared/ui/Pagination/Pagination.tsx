import clsx from 'clsx'
import styles from './Pagination.module.scss'

export interface PaginationProps {
	currentPage: number
	totalPages: number
	onPageChange: (page: number) => void
}

export const Pagination = (props: PaginationProps) => {
	const { currentPage, totalPages, onPageChange } = props

	// из totalPages = 4 сделали массив 1, 2, 3, 4 и рендерим цифры пагинации
	const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

	return (
		<nav className={styles.pagination} aria-label='Пагинация'>
			<button
				type='button'
				className={styles.pagination__btn}
				disabled={currentPage === 1}
				onClick={() => onPageChange(currentPage - 1)}
			>
				←
			</button>

			{pages.map(page => (
				<button
					type='button'
					key={page}
					className={clsx(styles.pagination__page, page === currentPage && styles.pagination__page_active)}
					onClick={() => onPageChange(page)}
				>
					{page}
				</button>
			))}

			<button
				type='button'
				className={styles.pagination__btn}
				disabled={currentPage === totalPages}
				onClick={() => onPageChange(currentPage + 1)}
			>
				→
			</button>
		</nav>
	)
}
