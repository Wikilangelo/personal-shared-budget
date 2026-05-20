export type ISODateString = string;
export type CurrencyCode = "EUR" | "USD" | "GBP";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  preferredLocale: "it" | "en";
  householdName: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type AccountType = "cash" | "bank" | "card" | "wallet" | "other";

export type Account = {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: CurrencyCode;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type TransactionType = "income" | "expense";
export type TransactionScope = "personal" | "shared";
export type PaidBy = "me" | "partner";
export type CategoryType = TransactionType | "both";

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: CategoryType;
  isDefault?: boolean;
  archivedAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  scope: TransactionScope;
  paidBy: PaidBy;
  categoryId: string;
  accountId: string;
  note?: string;
  transactionDate: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type DashboardStats = {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  personalTotal: number;
  sharedTotal: number;
  previousMonthExpenseChangePercent: number;
};

export type CategoryBreakdown = {
  categoryId: string;
  categoryName: string;
  amount: number;
  percent: number;
  color: string;
};

export type SharedBalanceSummary = {
  totalShared: number;
  paidByMe: number;
  paidByPartner: number;
  eachShare: number;
  whoPaidMore: PaidBy | "even";
  amountToSettle: number;
  settlementDirection: "partner_owes_me" | "i_owe_partner" | "settled";
};

export type MonthlyOverview = {
  month: string;
  stats: DashboardStats;
  categoryBreakdown: CategoryBreakdown[];
  sharedBalance: SharedBalanceSummary;
};

export type TransactionFilters = {
  search?: string;
  month?: string;
  dateFrom?: string;
  dateTo?: string;
  type?: TransactionType | "all";
  scope?: TransactionScope | "all";
  categoryId?: string | "all";
  paidBy?: PaidBy | "all";
  accountId?: string | "all";
  minAmount?: number;
  maxAmount?: number;
};

export type CreateTransactionInput = Omit<
  Transaction,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateTransactionInput = Partial<CreateTransactionInput>;

export type CreateCategoryInput = Pick<
  Category,
  "color" | "icon" | "name" | "type"
>;

export type UpdateCategoryInput = Partial<CreateCategoryInput>;
