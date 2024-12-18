export interface SaleCheckout {
    items: SaleCheckoutItem[]
    totalAmount: number
  }
  
  export interface SaleCheckoutItem {
    product_id: SaleCheckoutProduct
    name: string
    description: string
    quantity: number
    unit_price: number
    total: number
  }
  
  export interface SaleCheckoutProduct {
    _id: string
    name: string
    description: string
  }
  