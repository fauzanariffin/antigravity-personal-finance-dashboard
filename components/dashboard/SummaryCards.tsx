"use client";

import { useExpenses } from "@/context/ExpenseContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { DollarSign, TrendingUp, Wallet } from "lucide-react";
import { useMemo } from "react";

export function SummaryCards() {
    const { expenses } = useExpenses();

    const stats = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

        const monthlyExpenses = expenses.filter((e) => {
            const date = new Date(e.date);
            return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        });

        const monthlySpent = monthlyExpenses.reduce((acc, curr) => acc + curr.amount, 0);

        // Calculate top category
        const categoryTotals: Record<string, number> = {};
        expenses.forEach((e) => {
            categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
        });

        let topCategory = "N/A";
        let maxAmount = 0;

        Object.entries(categoryTotals).forEach(([cat, amount]) => {
            if (amount > maxAmount) {
                maxAmount = amount;
                topCategory = cat;
            }
        });

        // Calculate average daily spend (simple version: total / days passed in month)
        // Or total / total days if we want overall average.
        // Let's do average daily spend for this month.
        const daysInMonth = now.getDate(); // Days passed so far
        const avgDaily = daysInMonth > 0 ? monthlySpent / daysInMonth : 0;

        return {
            totalSpent,
            monthlySpent,
            topCategory,
            avgDaily,
        };
    }, [expenses]);

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">
                        Total Spent
                    </CardTitle>
                    <Wallet className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${stats.totalSpent.toFixed(2)}</div>
                    <p className="text-xs text-gray-500">All time expenses</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">
                        Monthly Spend
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${stats.monthlySpent.toFixed(2)}</div>
                    <p className="text-xs text-gray-500">For {new Date().toLocaleString('default', { month: 'long' })}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">
                        Top Category
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.topCategory}</div>
                    <p className="text-xs text-gray-500">Most spent category</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">
                        Avg. Daily (Month)
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${stats.avgDaily.toFixed(2)}</div>
                    <p className="text-xs text-gray-500">Per day this month</p>
                </CardContent>
            </Card>
        </div>
    );
}
