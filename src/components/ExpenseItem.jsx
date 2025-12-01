import "./ExpenseItem.css"
function ExpenseItem(){
    const expenseDate=new Date(2023,7,15).toISOString();
    const expenseTitle="Insurance";
    const expenseAmount=50;
    const expenseLocation="Banglore";

    return(<div className="expense-item">
        <div>{expenseDate}</div>
        <div className="expense-item__location">{expenseLocation}</div>
        <div className="expense-item__price">${expenseAmount}</div>
        <div> 
            <h2>{expenseTitle}</h2>
        </div>
    </div>);
}
export default ExpenseItem;