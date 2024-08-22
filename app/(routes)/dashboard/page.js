"use client";
import { useUser } from '@clerk/nextjs';
import React, { useEffect, useState } from 'react';
import CardInfo from '../dashboard/_component/CardInfo';
import BarChartDashboard from '../dashboard/_component/BarChartDashboard';
import { db } from '../../../utils/dbConfig';
import { Budgets, Expenses } from '../../../utils/schema';
import { desc, eq, getTableColumns, sql } from 'drizzle-orm';
import BudgetItem from './budgets/_components/BudgetItem';
import ExpenseLIstTable from './expenses/_components/ExpenseLIstTable';

function Dashboard() {
  const { user } = useUser();
  const [budgetList, setBudgetList] = useState([]);
  const [expensesList, setexpensetList] = useState([]);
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
    <div className='p-4 md:p-8'>
      <h2 className='font-bold text-2xl md:text-3xl'>Hi, {user?.fullName} 😊</h2>
      <p className='text-gray-500 text-sm md:text-base'>
        Here is what your money is experiencing, Let us manage your Expense
      </p>
      {error && <p className='text-red-500'>Error loading budget data: {error.message}</p>}

      <CardInfo budgetList={budgetList} />
      <div className='grid grid-cols-1 md:grid-cols-3 mt-6 gap-5'>
        <div className='md:col-span-2'>
          <BarChartDashboard budgetList={budgetList} />
          <ExpenseLIstTable ExpensesList={expensesList} refreshData={getBudgetList} />
        </div>
        <div className='grid gap-3'>
          <h2 className='font-bold text-lg md:text-xl'>Budget List</h2>
          {budgetList.map((budget, index) => (
            <BudgetItem budget={budget} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
