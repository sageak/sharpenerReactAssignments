import "./Expenses.css"
import ExpenseItem from "./ExpenseItem";
function Expenses(props){
    return(
      <div>
      {props.items.map((expense) => (
        <ExpenseItem
          key={expense.id}
          date={expense.date}
          title={expense.title}
          price={expense.price}
          location={expense.location}
        />
      ))}
    </div>
    )
  
}
export default Expenses;