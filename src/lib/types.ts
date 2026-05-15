export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export interface Client {
  id: string;
  userId: string;
  name: string;
  contactPerson?: string;
  contactEmail?: string;
  status: 'active' | 'inactive' | 'onboarding';
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  userId: string;
  clientId: string;
  vendor: string;
  amount: number;
  dueDate: string; // YYYY-MM-DD
  invoiceNumber: string;
  description?: string;
  status: 'pending' | 'approved' | 'paid' | 'overdue' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Exception {
  id: string;
  userId: string;
  invoiceId: string;
  clientId: string;
  type: 'missing_approval' | 'incorrect_amount' | 'duplicate_invoice' | 'missing_receipt' | 'payment_risk' | 'vendor_discrepancy' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  resolutionNotes?: string;
  status: 'open' | 'in_review' | 'resolved' | 'escalated' | 'closed';
  identifiedAt: string;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export type ActivityEvent = {
  id: string;
  action: string;
  user: string;
  avatar: string;
  time: string;
  type: 'create' | 'update' | 'resolve' | 'escalate' | 'alert' | 'approve';
};

export type KpiSparklineData = {
  totalPendingExceptions: number[];
  highUrgencyExceptions: number[];
  exceptionsDueThisWeek: number[];
  pendingExceptionValue: number[];
  resolvedThisMonth: number[];
  resolutionRate: number[];
};

export type ChartData = {
  weeklyLabels: string[];
  exceptionsCount: number[];
  resolvedCount: number[];
  pendingValue: number[];
};