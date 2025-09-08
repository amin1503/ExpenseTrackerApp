import React, { useState } from 'react'
import DashboardLayout from '../../components/Layout/DashboardLayout'
import { useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import IncomeOverview from '../../components/income/IncomeOverview';
import Modal from '../../components/Modal';
import AddIncomeForm from '../../components/income/AddIncomeForm';
import IncomeList from '../../components/income/IncomeList';
import DeleteAlert from '../../components/Layout/DeleteAlert';
import {useUserAuth} from "../../hooks/useUserAuth";
import {toast} from 'react-hot-toast'


export const Income = () => {
  useUserAuth();
  const[IncomeData,setIncomeData]=useState([]);
  const[loading,setLoading]=useState(false);
  const[openDeleteAlert,setOpenDeleteAlert]=useState({
    show:false,
    data:null
  });
const [OpenAddIncomeModal,setOpenAddIncomeModal]=useState(false)

const fetchIncomeDetails= async () =>{
  if(loading) return;
  try{
    const response=await axiosInstance.get(
      `${API_PATHS.INCOME.GET_ALL_INCOME}`
    );
    if(response.data){
      setIncomeData(response.data)
    }
  } catch(err){
    console.log("Something went Wrong,Pleasetry again",err)
  } finally{
    setLoading(false);
  }
};

const handleAddIncome=async(income)=>{
  const { source,amount,date,icon}=income;
  if(!source.trim()){
    toast.error("Source is Required");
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
    await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME,{
      source,amount,date,icon,
    })
    setOpenAddIncomeModal(false);
    toast.success("Income Added Successfully");
    fetchIncomeDetails();
  } catch(error){
    console.error("Error adding income",error.response?.data?.message|| err.message)
  }
};

const deleteIncome=async(id)=>{
  try{
    await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id))
    setOpenDeleteAlert({show:false,data:null})
    toast.success("Income details Deleted Successfully");
    fetchIncomeDetails();
  }catch(error){
    console.error("Error deleting Income: ",error.response?.data?.message|| error.message )
  }

}

const handleDownloadIncome=async()=>{
  try{
    const response=await axiosInstance.get(
      API_PATHS.INCOME.DOWNLOAD_INCOME,
      {
        responseType:"blob"
      }
    );
    const url=window.URL.createObjectURL(new Blob([response.data]))
    const link=document.createElement("a")
    link.href=url
    link.setAttribute("download","income_details.xlsx")
    document.body.appendChild(link)
    link.click()
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  }catch(error){
    console.error("Error Downloading Income",error)
    toast.error("Failed to download Income details.Please try again.")
  }
};

useEffect(() => {
  fetchIncomeDetails()

  return () => {}  
}, [])


  return (
   <DashboardLayout  activeMenu='Income'>
    <div className='my-5 mx-auto'>
      <div className=''>
        <IncomeOverview
        transactions={IncomeData}
        onAddIncome={()=>setOpenAddIncomeModal(true)}/>
      </div>
      <IncomeList
      transactions={IncomeData}
      onDelete={(id)=>{
        setOpenDeleteAlert({show:true,data:id});
      }}
      onDownload={handleDownloadIncome}
      />
    </div>
    <Modal
    isOpen={OpenAddIncomeModal}
    onaddClose={()=>setOpenAddIncomeModal(false)}
    title="Add Income"
    >
      <AddIncomeForm onAddIncome={handleAddIncome}/>
    </Modal>
    <Modal
    isOpen={openDeleteAlert.show}
    onClose={()=>setOpenDeleteAlert({show:false,data:null})}
    title="Delete Income">
      <DeleteAlert
        content="Are you sure do you want to delete this Income detail ?"
        onDelete={()=>deleteIncome(openDeleteAlert.data)}

        />
     
    </Modal>
   </DashboardLayout>
  )
}
export default Income;