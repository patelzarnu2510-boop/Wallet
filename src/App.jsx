import React, { useState } from 'react'

function App() {
  const [data, setdata] = useState([]);
  const [type, settype] = useState("Income");
  const [Des, setDes] = useState("");
  const [Amount, setAmount] = useState("");

  const totalIncome = data
    .filter((A) => A.type === "Income")
    .reduce((prev, curr) => prev + curr.Amount, 0);
  const totalExpenses = data
    .filter((A) => A.type === "Expenses")
    .reduce((prev, curr) => prev + curr.Amount, 0);
  const Balance = totalIncome - totalExpenses;

  const Adata = () => {
    // e.preventDefault();
    if (!Des || !Amount) return;
    setdata([...data, {  Amount: Number(Amount) , Des, type },]);
    setDes("");
    setAmount("");
  }

  return (
    <div className=' bg-gray-300   h-screen w-full flex flex-col justify-between items-center pt-10 '>
      <div className='flex flex-col  items-center justify-center h-20 w-50 '>
        <h1 className='text-[20px]'>My Wallet Balance</h1>
        <h1 className='text-4xl font-bold'>₹{Balance}</h1>
      </div>
      <div className='flex   h-40 w-220 justify-between items-center'>
        <div className='text-white rounded-2xl bg-blue-500 h-30 w-105 '>
          <div className=' h-25 border-b-6 border-b-blue-400 w-95 ml-5'>
            <h1 className='pt-5 pl-5 text-[18px] text-gray-300'>INCOME</h1>
            <h1 className=' pl-6 text-2xl'>+ ₹{totalIncome}</h1>
          </div>
        </div>
        <div className='bg-black text-white rounded-2xl h-30 w-105 '>
          <div className=' h-25 border-b-6 border-b-amber-500 w-95 ml-5  '>
            <h1 className='pt-5 pl-5 text-[18px] text-gray-300'>EXPENSES</h1>
            <h1 className=' pl-6 text-2xl'>- ₹{totalExpenses}</h1>
          </div>
        </div>
      </div>
      <div className=' flex flex-col pt-5 pb-5 bg-white rounded-2xl h-50 w-220 gap-3' >
        <div className=' text-2xl h-10 pl-5 '>Add New Transaction</div>
        <div className=' flex  gap-2 h-15 pl-5 pr-5 justify-between '>
          <label className=' flex flex-col w-50 gap-1'>Type
            <select name='type' onChange={(e) => settype(e.target.value)}
              className='h-10 w-48 ml-1 rounded-[10px] bg-white border-2 border-gray-400'>
              <option value='Income'>Income</option>
              <option value="Expenses">Expenses</option>
            </select>
          </label>
          <label className=' flex flex-col w-100 gap-1 ' >Description
            <input vlaue={Des} type='text' name="Description" onChange={(e) => setDes(e.target.value)}

              placeholder='e.g. Salary, Rent, Grocery' className='h-10 w-99 ml-1 rounded-[10px] bg-white border-2 border-gray-400' />
          </label><label className=' flex flex-col w-50 gap-1 '>Amount
            <input type='number' onChange={(e) => setAmount(e.target.value)}

              placeholder='0' className='h-10 w-48 ml-1 rounded-[10px] bg-white border-2 border-gray-400' /></label>
        </div>
        <div className='mt-3 w-50 h-10 flex items-center ml-165 rounded-2xl text-black bg-amber-600'>
          <button className='w-50 h-10' onClick={Adata}>+ Add Transaction </button>
        </div>
      </div>
      <div className=' flex mt-5  w-220 justify-between '>
        <div className='flex  flex-col  w-105 justify-between gap-2 '><h1 className='mb-3'>INCOME</h1>
          {data.filter(A => A.type === "Income")
            .map((A =>
              <div className=' flex justify-between bg-white h-15 mb-3  items-center rounded-[10px]  pr-5 pl-5' key={A.value}>
                <h1>{A.Des}</h1>
                <h1 className='text-blue-500' >+ {A.Amount}</h1>
              </div>
            ))}
        </div>
        <div className='flex  flex-col w-105 justify-between  gap-2 '>
           <h1 className='mb-3'>EXPENSES</h1>
          {data.filter(A => A.type === "Expenses").map((A =>
            <div className=' flex justify-between bg-white h-15  mb-3 items-center rounded-[10px]  pr-5 pl-5' key={A.value}>
              <h1 >{A.Des}</h1>
              <h1 className='text-amber-500'>-{A.Amount}</h1>
            </div>

          ))}
        </div>
      </div>
      <div className='bg-black text-white h-15 w-screen flex items-center'>
        <h1 className='flex items-center justify-center pl-150 gap-2' > © All rights reserved by  <span className='text-amber-800 font-bold'>|| Keshav Docs</span></h1>
      </div>
    </div>
  )
}

export default App
