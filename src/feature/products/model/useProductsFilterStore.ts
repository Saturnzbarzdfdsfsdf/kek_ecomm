import { create } from 'zustand'

interface ProductsFilterState {
	sort?: string
	// category?: string
	search?: string

	setSort: (sort: string) => void
	// setCategory: (category?: string) => void
	setSearch: (search: string) => void
}

export const useProductsFilterStore = create<ProductsFilterState>(set => ({
	sort: '',
	category: undefined,
	search: '',

	setSort: sort => set({ sort }),
	// setCategory: category => set({ category }),
	setSearch: search => set({ search }),
}))