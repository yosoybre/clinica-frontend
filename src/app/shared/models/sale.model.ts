export type PaymentMethodType =
  | 'cash'
  | 'debit_card'
  | 'credit_card'
  | 'transfer';

export interface ProductOrAnalysis {
  product_id?: { [key: string]: any };
  analysis_id?: { [key: string]: any };
  name: string; // Nombre del producto o análisis
  description?: string; // Descripción opcional
  quantity: number; // Cantidad
  unit_price: number; // Precio unitario
  total: number; // Total (cantidad * precio unitario)
}

export interface PaymentMethod {
  method: PaymentMethodType;
  amount: number; // Monto correspondiente a este método de pago
}

export interface Sale extends Document {
  _id?: string;
  admission_id: { [key: string]: any };
  total_amount: number; // Monto total de la venta
  payment_methods: PaymentMethod[]; // Métodos de pago utilizados
  items: ProductOrAnalysis[]; // Lista de productos/análisis
  createdAt?: string;
}
