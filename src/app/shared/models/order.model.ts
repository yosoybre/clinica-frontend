export interface OrderProduct {
  product_id: string;
  quantity: number;
  price: number;
  total: number;
}

export interface OrderAnalysis {
  analysis_id: string;
  price: number;
}

export type OrderStatus = 'created' | 'pending' | 'completed' | 'canceled';

export interface Order {
  _id: string;
  admission_id?: string;
  products: OrderProduct[];
  analysis: OrderAnalysis[];
  status: OrderStatus;
  cancellation_reason?: string;
  total: number;
  created_by: { _id: string; full_name: string };
  folio?: string;
  createdAt: string;
  status_changed_by: { _id: string; full_name: string };
  status_changed_at: Date;
}
