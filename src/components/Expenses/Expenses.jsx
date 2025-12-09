import React,{useState} from "react";
import "./Expenses.css"
import ExpenseItem from "./ExpenseItem";
import Card from "../UI/Card";
import ExpensesFilter from "./ExpensesFilter";
const Expenses=(props)=>{
  const [filteredYear,setFilteredYear]=useState('2023')
  const changeFilterHandler=(selectedYear)=>{
    setFilteredYear(selectedYear);
  }

  const filteredExpenses=props.items.filter(expense=>{
    return expense.date.getFullYear().toString()===filteredYear;
  })
    let expensesContent=<p>No expenses found</p>

    if(filteredExpenses.length>0){
      expensesContent=filteredExpenses.map((expense)=>{
        return(
          <>
          <ExpenseItem
          key={expense.id}
          date={expense.date}
          title={expense.title}
          price={expense.price}
          />
          
          {filteredExpenses.length===1 && <p>Only one expense.Please add more</p>}
          
          
          </>
        )

      })
      
    }

  
    return(
      <Card className="expenses">
        <ExpensesFilter selected={filteredYear} onChangeFilter={changeFilterHandler}/>
      
        
        
      
      {expensesContent}

    </Card>
    )
  
}
export default Expenses;