"use client";
import React, { useEffect, useState } from "react";
import { db } from "../../../../../utils/dbConfig";
import { Budgets, Expenses } from "../../../../../utils/schema";
import { desc, eq } from "drizzle-orm";
import { useUser } from "@clerk/nextjs";
import { getTableColumns, sql } from "drizzle-orm";
import BudgetItem from "../../budgets/_components/BudgetItem";
import AddExpense from "../_components/AddExpense";
import ExpenseListTable from "../_components/ExpenseLIstTable";
import EditBudget from "../_components/EditBudget";
import { PenBox, Trash } from "lucide-react";
import { Button } from "../../../../../components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../../../components/ui/alert-dialog";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from 'react-icons/fa'; 

function ExpensesScreen({ params }) {
  const [budgetInfo, setBudgetInfo] = useState([]);
  const [ExpensesList, setExpensesList] = useState([]);
  const user = useUser();
  const router = useRouter(); 

  useEffect(() => {
    user && getBudgetInfo();
  }, [user]);

  const getBudgetInfo = async () => {
    const result = await db
      .select({
        ...getTableColumns(Budgets),
        totalSpend: sql`sum(${Expenses.amount})`.mapWith(Number),
        totalItem: sql`count(${Expenses.id})`.mapWith(Number),
      })
      .from(Budgets)
      .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
      .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress))
      .where(eq(Budgets.id, params.id))
      .groupBy(Budgets.id);
    setBudgetInfo(result[0]);
    getExpenseList();
  };

  const getExpenseList = async () => {
    const result = await db
      .select()
      .from(Expenses)
      .where(eq(Expenses.budgetId, params.id))
      .orderBy(desc(Expenses.id));
    setExpensesList(result);
  };

  const deleteBudget = async () => {
    const expenseresult = await db
      .delete(Expenses)
      .where(eq(Expenses.budgetId, params.id))
      .returning();
    if (expenseresult) {
      const result = await db
        .delete(Budgets)
        .where(eq(Budgets.id, params.id))
        .returning();
      toast("Budget Deleted!");
      router.replace("/dashboard/budgets");
    }
  };

  const handleBackClick = () => {
    router.push("/dashboard");
  };

  return (
    <div className="p-10">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={handleBackClick} className="text-black hover:text-blue-700 flex items-center">
            <FaArrowLeft className="mr-2" />
          </button>
          <h2 className="font-bold text-2xl">My Expenses</h2>
        </div>
        <div className="flex gap-2 items-center">
          <EditBudget budgetInfo={budgetInfo} refreshData={() => getBudgetInfo()} />
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="flex gap-2" variant="destructive">
                <Trash /> DELETE
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your current budget along with the expenses and removes the data from the server.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={deleteBudget}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-5">
        {budgetInfo ? (
          <BudgetItem budget={budgetInfo} />
        ) : (
          <div className="w-full bg-slate-200 rounded-lg h-[150px] animate-pulse"></div>
        )}
        <AddExpense budgetId={params.id} user={user} refreshData={() => getBudgetInfo()} />
      </div>
      <div className="mt-4">
        <ExpenseListTable ExpensesList={ExpensesList} refreshData={() => getBudgetInfo()} />
      </div>
    </div>
  );
}

export default ExpensesScreen;
