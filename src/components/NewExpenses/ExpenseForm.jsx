import React,{useState} from 'react';
import './ExpenseForm.css'
const ExpenseForm=()=>{
    const [userInput,setUserInput]=useState({
        enteredTitle:"",
        enteredAmount:"",
        enteredDate:""
    })
    

    const titleChangeHandler=(event)=>{
    setUserInput((prevState)=>{
        return{
            ...prevState,enteredTitle:event.target.value
        }
    })

    }
    
const amountChangeHandler=(event)=>{
    setUserInput((prevState)=>{
        return{
            ...prevState,enteredAmount:event.target.value
        }
    })
}
const dateChangeHandler=(event)=>{
    setUserInput((prevState)=>{
        return{
            ...prevState,enteredDate:event.target.value
        }
    })
}
    return(
        <form>
            <div className="new-expense__controls">
                <div className="new-expense__control">
                    <label htmlFor="title">Title</label>
                    <input id="title" type="text" value={userInput.enteredTitle} onChange={titleChangeHandler} />

                </div>

                <div className="new-expense__control">
                    <label htmlFor="amount">Amount</label>
                    <input id="amount" type="number" value={userInput.enteredAmount} onChange={amountChangeHandler}/>
                    </div>

                 <div className="new-expense__control">
                    <label htmlFor="date">Date</label>
                    <input id="date" type="date" min="2023-01-01" max="2024-12-31" value={userInput.enteredDate} onChange={dateChangeHandler} />
                    </div>  
                </div> 


                <div className="new-expense__actions">
                    <button type="submit">Add Expense</button>

                </div>

            
        </form>

        
    )

}
export default ExpenseForm;