"use client";

import { useState } from "react";
import { useExpenses } from "@/context/ExpenseContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowUpDown, Trash2, Edit2 } from "lucide-react";
import { Expense } from "@/types";

type SortField = "date" | "amount" | "category";
type SortDirection = "asc" | "desc";

export function ExpenseTable() {
    const { expenses, deleteExpense } = useExpenses();
    const [sortField, setSortField] = useState<SortField>("date");
    const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("asc");
        }
    };

    const sortedExpenses = [...expenses].sort((a, b) => {
        let result = 0;
        if (sortField === "date") {
            result = new Date(a.date).getTime() - new Date(b.date).getTime();
        } else if (sortField === "amount") {
            result = a.amount - b.amount;
        } else if (sortField === "category") {
            result = a.category.localeCompare(b.category);
        }

        return sortDirection === "asc" ? result : -result;
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th
                                    className="px-6 py-3 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSort("date")}
                                >
                                    <div className="flex items-center">
                                        Date
                                        <ArrowUpDown className="w-4 h-4 ml-1" />
                                    </div>
                                </th>
                                <th
                                    className="px-6 py-3 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSort("category")}
                                >
                                    <div className="flex items-center">
                                        Category
                                        <ArrowUpDown className="w-4 h-4 ml-1" />
                                    </div>
                                </th>
                                <th className="px-6 py-3">Note</th>
                                <th
                                    className="px-6 py-3 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSort("amount")}
                                >
                                    <div className="flex items-center">
                                        Amount
                                        <ArrowUpDown className="w-4 h-4 ml-1" />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedExpenses.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                                        No expenses found.
                                    </td>
                                </tr>
                            ) : (
                                sortedExpenses.map((expense) => (
                                    <tr key={expense.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            {new Date(expense.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                                                {expense.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 truncate max-w-[200px]">
                                            {expense.note || "-"}
                                        </td>
                                        <td className="px-6 py-4 font-medium">
                                            ${expense.amount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => deleteExpense(expense.id)}
                                                className="text-red-600 hover:text-red-900 ml-4"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
