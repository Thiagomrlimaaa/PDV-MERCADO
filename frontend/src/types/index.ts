export interface Tenant {
  id: string;
  name: string;
  trade_name: string;
  document: string;
  email: string;
  phone: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'OWNER' | 'ADMIN' | 'MANAGER' | 'CASHIER' | 'STOCKIST';
  tenant?: Tenant;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  unit: string;
  cost_price: string;
  selling_price: string;
  margin_percent: number;
  is_weighable: boolean;
  is_perishable: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface PaymentItem {
  method: 'CASH' | 'PIX' | 'DEBIT' | 'CREDIT';
  amount: number;
}

export interface OfflineSale {
  operation_id: string;
  cash_session_id?: string;
  discount: number;
  items: {
    product_id: string;
    quantity: number;
    unit_price: number;
  }[];
  payments: {
    method: string;
    amount: number;
  }[];
  created_at: string;
  synced: boolean;
}
