// features/products/model/usePaginationStore.ts
import { create } from 'zustand'

interface PaginationState {
	currentPage: number
	itemsPerPage: number
	setPage: (page: number) => void
}

export const usePaginationStore = create<PaginationState>(set => ({
	currentPage: 1,
	itemsPerPage: 4,
	setPage: page => set({ currentPage: page }),
}))
