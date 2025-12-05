import React,{useState} from 'react';
import './ExpenseForm.css'
const ExpenseForm=()=>{
    const [enteredTitle,setEnteredTitle]=useState('')
    const [enteredAmount,setEnteredAmount]=useState('')
    const [enteredDate,setEnteredDate]=useState('')

    const titleChangeHandler=(event)=>{
    setEnteredTitle(event.target.value);

    }
    
const amountChangeHandler=(event)=>{
    setEnteredAmount(event.trget.value);
}
const dateChangeHandler=(event)=>{
    setEnteredDate(event.target.value);
}
    return(
        <form>
            <div className="new-expense__controls">
                <div className="new-expense__control">
                    <label htmlFor="title">Title</label>
                    <input id="title" type="text" onChange={titleChangeHandler} />

                </div>

                <div className="new-expense__control">
                    <label htmlFor="amount">Amount</label>
                    <input id="amount" type="number" onChange={amountChangeHandler}/>
                    </div>

                 <div className="new-expense__control">
                    <label htmlFor="date">Date</label>
                    <input id="date" type="date" min="2023-01-01" max="2024-12-31" onChange={dateChangeHandler} />
                    </div>  
                </div> 


                <div className="new-expense__actions">
                    <button type="submit">Add Expense</button>

                </div>

            
        </form>

        
    )

}
export default ExpenseForm;