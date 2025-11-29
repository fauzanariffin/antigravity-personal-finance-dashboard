"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Expense, Category } from "@/types";

interface ExpenseContextType {
    expenses: Expense[];
    addExpense: (expense: Omit<Expense, "id">) => void;
    deleteExpense: (id: string) => void;
    editExpense: (id: string, updatedExpense: Omit<Expense, "id">) => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

const STORAGE_KEY = "personal-finance-expenses";

const INITIAL_DATA: Expense[] = [
    {
        id: "1",
        date: new Date().toISOString(),
        category: "Food",
        amount: 25.5,
        note: "Lunch with colleagues",
    },
    {
        id: "2",
        date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        category: "Transport",
        amount: 15.0,
        note: "Uber ride",
    },
    {
        id: "3",
        date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        category: "Bills",
        amount: 120.0,
        note: "Internet bill",
    },
];

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setExpenses(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse expenses", e);
                setExpenses(INITIAL_DATA);
            }
        } else {
            setExpenses(INITIAL_DATA);
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever expenses change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
        }
    }, [expenses, isLoaded]);

    const addExpense = (expense: Omit<Expense, "id">) => {
        const newExpense = { ...expense, id: crypto.randomUUID() };
        setExpenses((prev) => [newExpense, ...prev]);
    };

    const deleteExpense = (id: string) => {
        setExpenses((prev) => prev.filter((e) => e.id !== id));
    };

    const editExpense = (id: string, updatedExpense: Omit<Expense, "id">) => {
        setExpenses((prev) =>
            prev.map((e) => (e.id === id ? { ...updatedExpense, id } : e))
        );
    };

    return (
        <ExpenseContext.Provider
            value={{ expenses, addExpense, deleteExpense, editExpense }}
        >
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpenses() {
    const context = useContext(ExpenseContext);
    if (context === undefined) {
        throw new Error("useExpenses must be used within an ExpenseProvider");
    }
    return context;
}
