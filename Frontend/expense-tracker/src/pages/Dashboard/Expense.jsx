import React, { useEffect } from "react";
import DashboardLayout from "./../../component/Layouts/DashboardLayout";
import { useUserAuth } from "../../hook/useUserAuth";
import { useState } from "react";
import toast from "react-hot-toast";
import { API_PATHS } from "../../utilis/apiPaths";
import axiosInstance from "../../utilis/axiosInstance";
import ExpenseOverview from "../../component/Expense/ExpenseOverview";
import Modal from "../../component/Layouts/Modal";
import AddExpenseForm from "../../component/Expense/AddExpenseForm";
import ExpenseList from "../../component/Expense/ExpenseList";
import DeleteAlert from "../../component/Layouts/DeleteAlert";

const Expense = () => {
  useUserAuth();
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeletAlert] = useState({
    show: false,
    data: null,
  });
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);

  // Get All Income Details
  const fetchExpenseDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`
      );

      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong , Please try again", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Add Expense
  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon } = expense;

    // Validation Chekcs
    if (!category.trim()) {
      toast.error("Category is required.");
      return;
    }
    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon,
      });

      setOpenAddExpenseModal(false);
      toast.success("Expense added Successfully");
      fetchExpenseDetails();
    } catch (error) {
      console.error(
        "Error adding expense:",
        error.response?.data?.message || error.message
      );
    }
  };

    // Delete expense
  const deleteExpense = async(id) =>{

    try{
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
      setOpenDeletAlert({show: false, data:null})
      toast.success("Expense details deleted successfully");
      fetchExpenseDetails();
    } catch(error){
      console.error(
        "Error deleting expense",
        error.response?.data?.message || error.message
      );
    }
  }

  // Handle Download expense details
  const handleDownloadExpenseDetails = async() =>{
      try{
        const response = await axiosInstance.get(
          API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
          {
            responseType:"blob",
          }
        );

        // Create a URL for the bolb
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download","expense_details.xlsx");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
      }catch(error){
        console.error("Error downloading expense details:",error);
        toast.error("Failed to download expense details. Please try again")
      }
  }


  useEffect(() => {
    fetchExpenseDetails();
    return () => {};
  }, []);

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModal(true)}
            />
          </div>

          <ExpenseList 
            transactions = {expenseData}
            onDelete = {(id) => {
              setOpenDeletAlert({show: true, data:id});
            }}
            onDownload = {handleDownloadExpenseDetails}
          />

        </div>

        <Modal
          isOpen={openAddExpenseModal}
          onClose={() => setOpenAddExpenseModal(false)}
          title="Add Expense"
        >
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </Modal>

        <Modal
          isOpen = {openDeleteAlert.show}
          onClose={() => setOpenDeletAlert({show:false, data:null})}
          title = "Delete Expense"
        >
          <DeleteAlert 
            content = "Are you sure you want to delete this expense details? "
            onDelete = {() => deleteExpense(openDeleteAlert.data)}
          />
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default Expense;
