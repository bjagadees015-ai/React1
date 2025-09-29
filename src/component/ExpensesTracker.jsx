import React, { useContext } from 'react';
import { ExpenseContext } from '../App';

const ExpensesTracker = () => {
  const { Product } = useContext(ExpenseContext);

  return (
    <div>
      <h1>Expense Tracker</h1>
      <p>Products count: {Product.length}</p>
    </div>
  );
};

export default ExpensesTracker;
