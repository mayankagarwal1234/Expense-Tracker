"use client"
import React, { useEffect } from 'react';
import SideNav from './_component/SideNav';
import DashboardHeader from './_component/DashboardHeader';
import { db } from '../../../utils/dbConfig';  
import { Budgets } from '../../../utils/schema'; 
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import { useRouter } from 'next/navigation';
import { Toaster } from '../../../components/ui/sonner';

function DashboardLayout({ children }) {
  const { user } = useUser();
  const router=useRouter();

  useEffect(() => {
    if (user) {
      checkUserBudgets();
    }
  }, [user]);

  const checkUserBudgets = async () => {
    try {
      if (!user || !user.primaryEmailAddress || !user.primaryEmailAddress.emailAddress) {
        console.error('User email address is undefined');
        return;
      }

      const result = await db.select()
        .from(Budgets)
        .where(eq(Budgets.createdBy, user.primaryEmailAddress.emailAddress));

      console.log(result);
      if(result?.length==0){
          router.replace('/dashboard/budgets')
      }
    } catch (error) {
      console.error('Error fetching user budgets:', error);
    }
  };

  return (
    <div>
      <div className='fixed md:w-64 hidden md:block co'>
        <SideNav />
      </div>
      <div className='md:ml-64'>
        <Toaster/>
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;
