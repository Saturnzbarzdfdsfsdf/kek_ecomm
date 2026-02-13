export interface IProduct {
	id: number
	title: string
	price: number
	imageUrl: string
	types: Array<number>
	sizes: Array<number>
	category: number
	rating: number
}

export type IProductCardProps = Pick<
	IProduct,
	'imageUrl' | 'title' | 'sizes' | 'price' | 'id'
>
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

export interface IProductsParams {
	page: number
	limit: number
	sort?: string
	category?: string
	search?: string
}
