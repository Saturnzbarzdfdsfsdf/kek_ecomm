import { useEffect, useState, useRef, useCallback } from 'react'
import { useDebounce } from '@/shared/libs/hooks/useDebounce'
import { useProductsFilterStore } from '@/feature/products/model/useProductsFilterStore'
import { useClickAway } from 'react-use'

import { SearchOverlay } from './SearchOverlay'
import { usePaginationStore } from '@/feature/products/model/usePaginationStore'
import { useProductGroupApi } from '@/feature/products/model/useProductGroupApi'
import { ProductSearchDropdown } from './ProductSearchDropdown'

import type { ChangeEvent } from 'react'
import styles from './Search.module.scss'

export const Search = () => {
	const [search, setSearch] = useState('')
	const [isOpen, setIsOpen] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	const { setPage } = usePaginationStore()
	const { setSearch: setSearchZustand } = useProductsFilterStore()
	const { products, isLoading } = useProductGroupApi()

	const debouncedSearch = useDebounce(search, 350)

	const onChangeValue = (e: ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value)
	}

	const onFocus = () => setIsOpen(true)
	const closeSearch = useCallback(() => setIsOpen(false), [])

	useClickAway(ref, closeSearch)

	useEffect(() => {
		setSearchZustand(debouncedSearch)
		setPage(1)
	}, [debouncedSearch, setSearchZustand, setPage])

	return (
		<>
			<SearchOverlay isVisible={isOpen} />

			<div className={styles.wrapper} ref={ref}>
				<input
					value={search}
					onChange={onChangeValue}
					onFocus={onFocus}
					className={styles.input}
					type='text'
					placeholder='Search products...'
				/>

				{isOpen && search && (
					<ProductSearchDropdown
						products={products}
						isLoading={isLoading}
						onClose={closeSearch}
					/>
				)}
			</div>
		</>
	)
}
