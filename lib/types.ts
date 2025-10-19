export interface Expense {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
}

export interface FormData {
  date: string;
  amount: string;
  category: string;
  description: string;
}

export interface FormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export const CATEGORIES = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-orange-500',
  Transportation: 'bg-blue-500',
  Entertainment: 'bg-purple-500',
  Shopping: 'bg-pink-500',
  Bills: 'bg-red-500',
  Other: 'bg-gray-500',
};