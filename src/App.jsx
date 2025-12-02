

import ExpenseItem from "./components/ExpenseItem";

function App() {
  return (
    <div>
      <h1>My Expense Tracker</h1>
      <ExpenseItem date={new Date(2023,7,15)}
        title="Book"
        price="20"
        location="Delhi"
      
      />
      <ExpenseItem date={new Date(2023,10,11)}
        title="Pen"
        price="5"
        location="Hyderabad"
      
      />
      <ExpenseItem date={new Date(2023,1,14)}
        title="Laptop"
        price="200"
        location="Mumbai"
      
      />

    </div>
  );
}

export default App;
