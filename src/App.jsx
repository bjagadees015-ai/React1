import React, { useState, createContext } from 'react'
import ExpensesTracker from './component/ExpensesTracker'
import ExpenseForm from './component/ExpenseForm'
import ExpenseList from './component/ExpenseList'

export const ExpenseContext = createContext();

const App = () => {
  const [Product, setProduct] = useState(["12334"]);

  return (
    <div>
      <ExpenseContext.Provider value={{ Product, setProduct }}>
        <ExpensesTracker />
        <ExpenseForm />   {/* ✅ Fixed */}
        <ExpenseList />
      </ExpenseContext.Provider>
    </div>
  )
}+

export default App;
