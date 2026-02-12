import { IProduct } from '@/entities/product'

export interface ApiMeta {
	total_pages: number 
	total_items: number
	current_page: number
	per_page: number
	remaining_count: number
}

export interface ApiResponse {
	meta: ApiMeta
	items: IProduct[]
}
