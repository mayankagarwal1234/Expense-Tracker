import Link from "next/link";
import React from "react";
import Dashboard from "../../page";

function BudgetItem({ budget,key }) {
  const calculatePercentage=()=>{
    const per=(budget.totalSpend/budget.amount)*100
    return per.toFixed(2)
  }
  return (
    <Link href={'/dashboard/expenses/'+budget.id} >
      <div className="p-5 border rounded-lg hover:shadow-md cursor-pointer h-[170px]">
        <div  className="flex gap-2 items-center justify-between">
      <div className="flex gap-2 items-center ">
        <h2 className="text-2xl p-3 bg-slate-100 rounded-full px-4">
          {budget?.icon}
        </h2>
        <div >
          <h2 className="font-bold">{budget.name}</h2>
          <h2 className="text-sm text-gray-500">{budget.totalItem} Item</h2>
        </div>
      </div>
      <h2 className="font-bold text-primary text-lg">$ {budget.amount}</h2>
      </div>
      <div className="mt-5">
        <div className="flex mb-3 items-center justify-between">
          <h2 className="text-xs text-slate-400">Spent-${budget.totalSpend?budget.totalSpend:0}</h2>
          <h2 className="text-xs text-slate-400">Left-${budget.amount-budget.totalSpend}</h2>
        </div>
       <div className="w-full bg-slate-300 h-2 rounded-full">
       <div className=" bg-primary h-2 rounded-full" style={{width:`${calculatePercentage()}%`}}>

        </div>

       </div>
      </div>
      </div>
    </Link>
  );
}

export default BudgetItem;
