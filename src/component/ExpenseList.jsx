
import React, { useContext } from 'react';
import { ExpenseContext } from '../App';

const ExpenseList = () => {
  const { Product } = useContext(ExpenseContext);

  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {Product.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
