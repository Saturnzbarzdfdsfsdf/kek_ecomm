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
