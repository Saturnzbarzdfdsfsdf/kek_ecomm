import React from 'react'

import { useProductsFilterStore } from '@/feature/products/model/useProductsFilterStore'

import styles from './ProductSort.module.scss'

export const ProductSort = () => {
	const { setSort } = useProductsFilterStore()

	const handleOnChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setSort(e.target.value)
		console.log(e.target.value)
	}

	return (
		<div className={styles.wrapper}>
			<select onChange={handleOnChange} className={styles.select} name='sort'>
				<option value='default'>По умолчанию</option>
				<option value='price'>По цене ↑</option>
				<option value='-price'>По цене ↓</option>
			</select>
		</div>
	)
}
