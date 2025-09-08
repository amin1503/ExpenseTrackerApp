import React from 'react'
import DashboardLayout from '../../components/Layout/DashboardLayout';
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import { API_PATHS } from '../../utils/apiPaths';
import { useEffect } from 'react';
import { useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import InfoCard from '../../components/cards/InfoCard';
import { addThousandsSeparator } from '../../utils/helper';
import { LuHandCoins,LuWalletMinimal } from 'react-icons/lu';
import{IoMdCard} from 'react-icons/io';
import RecentTransactions from '../../components/Dashboard/RecentTransactions';
import FinanceOverview from '../../components/Dashboard/FinanceOverview';
import CustomPieChart from '../../components/charts/CustomPieChart';
import ExpenseTransactions from '../../components/Dashboard/ExpenseTransactions';
import Last30daysTransactions from '../../components/Dashboard/Last30daysTransactions';
import RecentIncomeWithChart from '../../components/Dashboard/RecentIncomeWithChart';
import RecentIncome from '../../components/Dashboard/RecentIncome';

export const Home = () => {
  useUserAuth();
  const navigate=useNavigate();
  const[DashboardData,setDashboardData]=useState(null);
  const[loading,setLoading]=useState(false);
  const fetchDashboardData=async()=>{
    if(loading) return;
    setLoading(true);
    try{
      const response=await axiosInstance.get(
        `${API_PATHS.DASHBOARD.GET_DATA}`
      );
      if(response.data){
        setDashboardData(response.data);
      }
    }catch(error){
      console.log("Something went wrong,Please try again",error);
    }finally{
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchDashboardData();
  
    return () => {}
  }, [])
  
  return (
    <DashboardLayout activeMenu='Dashboard'>
      <div className='my-5 mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 '>
        <InfoCard 
        icon={<IoMdCard/>}
        label="Total Balance"
        value={addThousandsSeparator(DashboardData?.totalBalance ||0 )}
        color="bg-orange-500"
        />
        <InfoCard 
        icon={<LuWalletMinimal/>}
        label="Total Income"
        value={addThousandsSeparator(DashboardData?.totalIncome ||0 )}
        color="bg-green-500"
        />
        <InfoCard 
        icon={<LuHandCoins/>}
        label="Total Expenses"
        value={addThousandsSeparator(DashboardData?.totalExpenses ||0 )}
        color="bg-red-500"
        />
        </div>
        <div className='grid grid-cold-1 md:grid-cols-2 gap-6 mt-6'>
          <RecentTransactions
          transactions={DashboardData?.recentTransactions}
          onSeeMore={()=>navigate("/expense")}
          />
          <FinanceOverview
          totalBalance={DashboardData?.totalBalance || 0}
          totalIncome={DashboardData?.totalIncome||0}
          totalExpense={DashboardData?.totalExpense||0}
          />
        <ExpenseTransactions 
          transactions={DashboardData?.last30DaysExpenses?.transactions||[]}
          onSeeMore={()=>navigate("\expense")}/>
          <Last30daysTransactions
          data={DashboardData?.last30DaysExpenses?.transactions|| [] }/>
          <RecentIncomeWithChart
          data={DashboardData?.last60daysIncome?.transactions?.slice(0,4)|| []}
          totalIncome={DashboardData?.totalIncome||0}/>
          <RecentIncome
          transactions={DashboardData?.last60daysIncome?.transactions||[]}
          onSeeMore={()=>navigate("/income")}/>
        </div>
        </div>
    </DashboardLayout>
    
  )
}

export default Home;
