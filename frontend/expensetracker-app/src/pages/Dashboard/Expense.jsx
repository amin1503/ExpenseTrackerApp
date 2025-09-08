import React from 'react'
import { useUserAuth } from '../../hooks/useUserAuth';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import { useState } from 'react';
import { useEffect } from 'react';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import AddExpenseForm from '../../components/Expense/AddExpenseForm';
import Modal from '../../components/Modal';
import ExpenseList from '../../components/Expense/ExpenseList';
import DeleteAlert from '../../components/Layout/DeleteAlert';
import {toast} from 'react-hot-toast'


export const Expense = () => {
  const[ExpenseData,setExpenseData]=useState([]);
    const[loading,setLoading]=useState(false);
    const[openDeleteAlert,setOpenDeleteAlert]=useState({
      show:false,
      data:null
    });
  const [OpenAddExpenseModal,setOpenAddExpenseModal]=useState(false)
  const fetchExpenseDetails= async () =>{
  if(loading) return;
  try{
    const response=await axiosInstance.get(
      `${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`
    );
     console.log("Fetched expenses:", response.data);
    if(response.data){
      setExpenseData(response.data)
    }
  } catch(err){
    console.log("Something went Wrong,Pleasetry again",err)
  } finally{
    setLoading(false);
  }
};

const handleAddExpense=async(expense)=>{
  const { category,amount,date,icon}=expense;
  if(!category.trim()){
    toast.error("Category is Required");
    return;
  }
  if(!amount || isNaN(amount)|| Number(amount)<0){
    toast.error("Amount should be valid number graeter than 0");
    return;

  }
  if(!date){
    toast.error("Date is Required");
    return;
  }
  try{
    await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE,{
      category,amount,date,icon,
    })
    setOpenAddExpenseModal(false);
    toast.success("Expense Added Successfully");
    fetchExpenseDetails();
  } catch(error){
    console.error("Error adding expense",error.response?.data?.message|| error.message)
  }
};

const deleteExpense=async(id)=>{
  try{
    await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id))
    setOpenDeleteAlert({show:false,data:null})
    toast.success("Expense details Deleted Successfully");
    fetchExpenseDetails();
  }catch(error){
    console.error("Error deleting Expense: ",error.response?.data?.message|| error.message )
  }

}

const handleDownloadExpenseDetails=async()=>{
  try{
    const response=await axiosInstance.get(
      API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
      {
        responseType:"blob"
      }
    );
    const url=window.URL.createObjectURL(new Blob([response.data]))
    const link=document.createElement("a")
    link.href=url
    link.setAttribute("download","expense_details.xlsx")
    document.body.appendChild(link)
    link.click()
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  }catch(error){
    console.error("Error Downloading Expense",error)
    toast.error("Failed to download expense details.Please try again.")
  }
};
useEffect(() => {
fetchExpenseDetails()

  return () => {}  
}, [])

  useUserAuth();
  return (
    <DashboardLayout activeMenu="Expense">
      <div className='my-5 mx-auto'>
        <div className='grid grid-cols-1 gap-6'>
          <div className=''>
            <ExpenseOverview
            transactions={ExpenseData}
            onExpenseIncome={()=>setOpenAddExpenseModal(true)}
            />
          </div>
          <ExpenseList
      transactions={ExpenseData}
      onDelete={(id)=>{
        setOpenDeleteAlert({show:true,data:id});
      }}
      onDownload={handleDownloadExpenseDetails}
      />
        </div>
        <Modal
        isOpen={OpenAddExpenseModal}
        onaddClose={()=>setOpenAddExpenseModal(false)}
        title="Add Expense">
          <AddExpenseForm onAddExpense={handleAddExpense}/>
        </Modal>
      </div>
      <Modal
    isOpen={openDeleteAlert.show}
    onClose={()=>setOpenDeleteAlert({show:false,data:null})}
    title="Delete Expense">
      <DeleteAlert
        content="Are you sure do you want to delete this Expense detail ?"
        onDelete={()=>deleteExpense(openDeleteAlert.data)}

        />
     
    </Modal>
    </DashboardLayout>
  )
}

export default Expense;