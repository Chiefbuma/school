// Finance related types
export enum InvoiceStatus {
  DRAFT = "draft",
  SENT = "sent",
  PARTIALLY_PAID = "partially_paid",
  PAID = "paid",
  OVERDUE = "overdue",
  CANCELLED = "cancelled",
}

export enum PaymentMethod {
  BANK_TRANSFER = "bank_transfer",
  CASH = "cash",
  CHEQUE = "cheque",
  MOBILE_MONEY = "mobile_money",
  CREDIT_CARD = "credit_card",
}

export interface FeeStructure {
  id: string;
  programme: string;
  academicYear: string;
  semester: number;
  tuitionFee: number;
  labFee: number;
  facilitiesFee: number;
  miscellaneousFee: number;
  totalFee: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  studentId: string;
  invoiceNumber: string;
  issueDate: Date;
  dueDate: Date;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: InvoiceStatus;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  invoiceId: string;
  studentId: string;
  amount: number;
  paymentDate: Date;
  method: PaymentMethod;
  reference: string;
  receipt?: string;
  createdAt: Date;
  updatedAt: Date;
}
