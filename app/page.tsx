"use client";

import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { ExpenseCharts } from "@/components/dashboard/ExpenseCharts";
import { AddExpenseForm } from "@/components/dashboard/AddExpenseForm";
import { ExpenseTable } from "@/components/dashboard/ExpenseTable";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      <header className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of your personal finances and recent transactions.
        </p>
      </header>

      <section>
        <SummaryCards />
      </section>

      <section>
        <ExpenseCharts />
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExpenseTable />
        </div>
        <div className="lg:col-span-1">
          <AddExpenseForm />
        </div>
      </section>
    </main>
  );
}
