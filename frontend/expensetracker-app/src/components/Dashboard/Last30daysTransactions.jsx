import React, { useState, useEffect } from 'react'
import { prepareExpenseBarChartData } from '../../utils/helper'
import CustomerBarchart from '../charts/CustomerBarchart'

const Last30daysTransactions = ({ data = [] }) => {
  const [charData, setCharData] = useState([])

  useEffect(() => {
    const result = prepareExpenseBarChartData(data)
    setCharData(result || [])
  }, [data])

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-center">
        <h5 className="text-lg">Last 30 Days Expenses</h5>
      </div>
      <CustomerBarchart data={charData} />
    </div>
  )
}

export default Last30daysTransactions
