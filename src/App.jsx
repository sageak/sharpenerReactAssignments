import React,{useState} from "react";
import Expenses from "./components/Expenses/Expenses";
import NewExpense from "./components/NewExpenses/NewExpense";
const Dummy_EXPENSES=[{ id: "1", date: new Date(2023, 7, 15), title: "Insurance", price: 100 },
    { id: "2", date: new Date(2024, 3, 25), title: "Book", price: 10 },
    { id: "3", date: new Date(2025, 10, 11), title: "Pen", price: 1 },
    { id: "4", date: new Date(2024, 1, 14), title: "Laptop", price: 200 },]

  
const App = () => {

  const [expenses,setExpenses]=useState(Dummy_EXPENSES)

  

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses)=>{
      return [expense,...prevExpenses]
    })
  };

  return (
    <div>
      <h1>My Expense Tracker</h1>

      {/* pass correct handler name */}
      <NewExpense onAddExpense={addExpenseHandler} />

      <Expenses items={expenses} />
    </div>
  );
};

export default App;
