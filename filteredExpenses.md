Here you go — **clean, organized, perfectly formatted Markdown notes** for your lecture 👇

---

# 📘 Controlled Components & Expenses Filter — Markdown Notes

---

## ## 🔥 What Are Controlled Components?

A **controlled component** is a child component whose:

* **UI is inside the child**
* **State and logic are inside the parent**

### 👉 Simple Meaning

```
Child = only displays things (UI)
Parent = decides value + updates state
```

The child **does not manage its own data**.
The parent **controls** what the child displays.

---

# 🧩 Example: Expenses Filter

We create this structure:

```
Expenses (Parent)
   └── ExpensesFilter (Child)
```

---

## ## 1️⃣ Child Component: UI Only

### ExpensesFilter.js

Contains:

```jsx
<select>
  <option value="2023">2023</option>
  <option value="2024">2024</option>
  <option value="2025">2025</option>
</select>
```

* Only UI.
* No state here.
* Will receive a value **from parent**.

---

## ## 2️⃣ Add CSS

```js
import "./ExpensesFilter.css";
```

---

## ## 3️⃣ Child Sends Selected Year to Parent

```jsx
const dropdownChangeHandler = (event) => {
  props.onChangeFilter(event.target.value);
};
```

* When user selects a year → send that year **to parent**.

---

## ## 4️⃣ Controlled Attribute in Child

```jsx
<select value={props.selected} onChange={dropdownChangeHandler}>
```

### Meaning:

* The dropdown’s selected value is **decided by parent**, not by child.
* This makes the child a **controlled component**.

---

# 🏠 5️⃣ Parent Component: Manages the State

Inside **Expenses.js**:

```jsx
const [filteredYear, setFilteredYear] = useState('2023');
```

Parent stores the selected year.

---

## ## 6️⃣ Parent Handles the Change

```jsx
const changeFilterHandler = (selectedYear) => {
  setFilteredYear(selectedYear);
};
```

* Receives the year from child
* Updates the parent's state
* React re-renders the UI

---

## ## 7️⃣ Parent Passes Props to Child

```jsx
<ExpensesFilter
  selected={filteredYear}
  onChangeFilter={changeFilterHandler}
/>
```

Parent → Child:

* `selected` = current selected year
* `onChangeFilter` = function child should call when dropdown changes

---

# 🔁 Full Data Flow (Very Important!)

```
User selects year in dropdown
     ↓
Child runs dropdownChangeHandler()
     ↓
Child calls props.onChangeFilter(selectedYear)
     ↓
Parent updates state using setFilteredYear()
     ↓
Parent passes updated year back to child through props
     ↓
Child receives new "selected" value and updates UI
```

So the parent **controls** the child completely.

---

# 🎯 Summary

### ✔ Controlled Component =

* Child’s value controlled by parent
* Child receives:

  * `value` (current selected year)
  * `onChange` function (to send updates)

### ✔ In this example:

* **ExpensesFilter** = controlled child
* **Expenses** = parent controlling state and logic

--



Here are **clean, structured Markdown notes** for the full lecture you provided.
Easy to read, well-organized, and exactly summarizing everything from the transcript.

---

# 📘 **React Filtering Feature — Markdown Notes**

---

## ## 🔧 Fixing Initial Mistakes

### ✔ 1. Wrong Class Name

The teacher corrected this:

```css
.expenses-filter__control
```

instead of:

```css
.expenses-filter
```

This fixed spacing between the **label** and the **select dropdown**.

---

### ✔ 2. Wrong `<option value="">`

All options mistakenly had the same value (`2023`).
So no matter what user selected, dropdown always showed **2023**.

Correct values:

```jsx
<option value="2024">2024</option>
<option value="2025">2025</option>
```

---

## ## 🔄 Dropdown Works Now

After fixing values, selecting:

* 2024 → shows 2024
* 2025 → shows 2025

Dropdown UI is fixed.

---

# 🎯 **Task Explained: Implement Expense Filter**

The feature you must implement:

📌 When user selects a year:

| Selected Year | Show Only Expenses From |
| ------------- | ----------------------- |
| 2023          | 2023                    |
| 2024          | 2024                    |
| 2025          | 2025                    |

Right now:
You see **all expenses no matter what** → filter is NOT applied yet.

---

# 🧪 Demo Example (Updated Expense Years)

The teacher changed years to make the filter visible:

* Some expenses → 2023
* Some → 2024
* Some → 2025

Expected:

* Select **2023** → show only 1 expense
* Select **2024** → show only 2
* Select **2025** → show only 1

But you still see all → filter missing.

---

# 📦 Passing Expenses From App to Expenses Component

In `App.js`:

```jsx
<Expenses items={dummyExpenses} />
```

And:

```jsx
const dummyExpenses = [
  { ... },
  { ... },
];
```

This array is passed into:

```jsx
props.items
```

inside `Expenses.js`.

---

# 🧩 Key Hint: Use `filter()` Method

`filter()` returns a **new array**.
It does NOT change the original expenses array.

Example:

```jsx
const filteredExpenses = props.items.filter((expense) => {
  return expense.date.getFullYear().toString() === filteredYear;
});
```

* `filteredYear` comes from state (selected dropdown value)
* Only items matching the chosen year will remain

---

# 🏗 Where to Write the Filter Code?

Inside `Expenses.js`, before mapping items.

Something like:

```jsx
const filteredExpenses = props.items.filter(...);
```

Then map filtered items:

```jsx
filteredExpenses.map(...)
```

---

# 📌 Summary of What You Must Do

### ✔ Step 1: Fix option values

### ✔ Step 2: Understand `props.items` contains ALL expenses

### ✔ Step 3: Use `filter()` to create a **filtered list**

### ✔ Step 4: Map the **filtered array**, not the full array

### ✔ Step 5: UI will automatically update

---

# 🧠 Reminder: Why Use `filter()`?

* Doesn’t mutate original array
* Returns a brand-new list
* Perfect for conditional rendering
* Works similarly to `.map()`

---

Here is a **clear, concise Markdown explanation** of the entire lesson you pasted — including the filter method and how it's used in the React expenses project.

---

# # 📘 Understanding JavaScript `filter()` and Using It in React

---

# ## 🔍 1. The JavaScript `filter()` Method

### **Given an array:**

```js
const arr = [1,2,3,4,5,6,7,8];
```

### **Using `filter()`**

```js
const newArr = arr.filter((element) => {
  return element > 4;
});
```

### **Result**

```
newArr      → [5, 6, 7, 8]
originalArr → [1,2,3,4,5,6,7,8]  (unchanged)
```

### ✔ Important points

* `filter()` **does not modify** the original array
* It returns a **brand-new array**
* Only elements for which the condition is **true** remain

---

# ## 🧠 2. Apply the Same Logic in the React Expense Project

You already have:

```js
const filteredYear = "2023"; // example
```

You receive all expenses from App:

```jsx
props.expenses
```

---

# ## 🧪 3. Create Filtered Expenses Array

Inside **Expenses.js**:

```js
const filteredExpenses = props.expenses.filter((expense) => {
  return expense.date.getFullYear().toString() === filteredYear;
});
```

### Explanation:

* `expense.date.getFullYear()` returns a **number**
* You convert it to string using `.toString()`
* Compare it with the selected year
* If equal → that expense becomes part of `filteredExpenses`

---

# ## 🎨 4. Render ONLY filtered expenses

Replace:

```jsx
props.expenses.map(...)
```

with:

```jsx
filteredExpenses.map((expense) => (
  <ExpenseItem
    key={expense.id}
    title={expense.title}
    amount={expense.amount}
    date={expense.date}
  />
));
```

---

# ## 🎉 5. Final Working Behavior

* Select **2023** → only 2023 expenses visible
* Select **2024** → only 2024 expenses visible
* Select **2025** → only 2025 expenses visible

**Filter works perfectly**.

---

# ## ✔ Final Summary

### `filter()`:

* loops over array
* returns new array
* includes only items that pass your condition

### React:

* Compute `filteredExpenses` using `filter()`
* Render only that array

---

If you want, I can give you:

✅ The entire final code of **App.js**, **Expenses.js**, **ExpensesFilter.js**
or
✅ A diagram showing the flow of data

Just tell me!


