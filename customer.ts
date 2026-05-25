export interface Customer {
  id: string;
  noRekening: string;
  name: string;
  address: string;
  bill: number;
  usage: number;
  payments: Payment[];
  usageHistory: Usage[];
}

export interface Payment {
  month: string;
  amount: number;
  status: 'paid' | 'unpaid';
}

export interface Usage {
  month: string;
  usage: number;
}

// Untuk extend type di customers.json
export interface CustomerData {
  customers: Customer[];
}