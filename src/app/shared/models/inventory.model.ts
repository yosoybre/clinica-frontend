export type InventoryType = 'entry' | 'exit';

export interface Inventory {
  _id?: string;
  product_id: {_id: string, name: string};
  type: InventoryType; // Tipo de movimiento
  quantity: number; // Cantidad de unidades
  reason?: string; // Descripción del motivo del movimiento
  admission_id?: {_id: string}; // Opcional: referencia a una admisión de paciente
  created_by: {_id: string, full_name: string}; // Quién registró el movimiento
  createdAt: string;
}
