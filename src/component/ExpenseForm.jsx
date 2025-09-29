import React, { useState, useContext } from 'react';
import { ExpenseContext } from '../App';

const ExpenseForm = () => {
  const [input, setInput] = useState('');
  const { Product, setProduct } = useContext(ExpenseContext);

  const addProduct = () => {
    if (input.trim() !== '') {
      setProduct([...Product, input.trim()]);
      setInput('');
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Add product"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addProduct}>Add</button>
    </div>
  );
};

export default ExpenseForm;
