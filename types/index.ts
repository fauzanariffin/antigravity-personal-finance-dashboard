export type Category = "Food" | "Transport" | "Entertainment" | "Bills" | "Other";

export interface Expense {
    id: string;
    date: string; // ISO string
    category: Category;
    amount: number;
    note: string;
}

export const CATEGORIES: Category[] = ["Food", "Transport", "Entertainment", "Bills", "Other"];
