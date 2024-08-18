"use client";
import React, { useEffect, useState } from "react";
import ExpenseListTable from "./_components/ExpenseLIstTable";
import { useUser } from "@clerk/nextjs";
import { db } from "../../../../utils/dbConfig";
import { eq, sql, desc, getTableColumns } from "drizzle-orm";
import { Budgets, Expenses } from "../../../../utils/schema";

function page() {
  const { user } = useUser();
  const [expensesList, setexpensetList] = useState([]);
  const [budgetList, setBudgetList] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      getBudgetList();
    }
  }, [user]);

  const getBudgetList = async () => {
    if (!user) return;

    try {
      const result = await db
        .select({
          ...getTableColumns(Budgets),
          totalSpend: sql`COALESCE(SUM(${Expenses.amount}), 0)`.mapWith(Number),
          totalItem: sql`COALESCE(COUNT(${Expenses.id}), 0)`.mapWith(Number),
        })
        .from(Budgets)
        .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
        .where(eq(Budgets.createdBy, user.primaryEmailAddress.emailAddress))
        .groupBy(Budgets.id)
        .orderBy(desc(Budgets.id));

      setBudgetList(result);
      getAllExpenses();
    } catch (error) {
      setError(error);
    }
  };

  const getAllExpenses = async () => {
    if (!user) return;

    try {
      const result = await db
        .select({
          id: Expenses.id,
          name: Expenses.name,
          amount: Expenses.amount,
          createdAt: Expenses.createdAt,
        })
        .from(Budgets)
        .rightJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
        .where(eq(Budgets.createdBy, user.primaryEmailAddress.emailAddress))
        .orderBy(desc(Expenses.id));
      setexpensetList(result);
    } catch (error) {
      setError(error);
    }
  };
  return (
    <div className="p-5">
      <h1 className="font-bold text-3xl mt-5 ">My Expenses</h1>
      {error && (
          <p className="text-red-500">
            Error loading budget data: {error.message}</p>
        )}
       <ExpenseListTable
          ExpensesList={expensesList}
          refreshData={() => getBudgetList()}/>
    </div>
  );
}

export default page;
