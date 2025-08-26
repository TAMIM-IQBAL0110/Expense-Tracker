import React from 'react'
import { useState } from 'react';
import { prepareExpenseLineChartData } from '../../utilis/helper';
import { LuPlus } from 'react-icons/lu';
import { useEffect } from 'react';
import CustomLineChart from '../Charts/CustomLineChart';

const ExpenseOverview = ({transactions, onExpenseIncome}) => {
    const [chartData, setChartData] = useState([]);
    
    useEffect (()=>{
        const result = prepareExpenseLineChartData(transactions);
        setChartData(result);
        return ()=>{};
    },[transactions]);

    return (
        <div className = "card">
            <div className = "flex items-center justify-between">
                <div className = "">
                    <h5 className = "text-lg">Expense Overview</h5>
                    <p className= "text-x5 text-gray-400 mt-0.5">
                         Track your spending trends over time gain insights
                         into where your money goes.
                    </p>
                </div>

                <button className = "add-btn" onClick={onExpenseIncome}>
                    <LuPlus className= "text-lg"/>
                    Add Expense
                </button>
            </div>

            <div className = "mt-10">
                <CustomLineChart data = {chartData}/>
            </div>
        </div>
  )
}

export default ExpenseOverview
