export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  images?: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'cv-download',
    name: 'CV Download',
    description: 'Download your professionally designed CV as a PDF',
    priceInCents: 500, // $5.00
  },
]
