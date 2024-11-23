export interface Product {
  _id?: string;
  code?: number;
  name: string;
  description?: string;
  price: number;
  sale_price: number;
  stock: number;
  deleted?: boolean;
}
