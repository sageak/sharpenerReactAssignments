Below is a **clean, organized, well-formatted Markdown version** of:

1. **A description of the task**
2. **A structured explanation of the entire lecture you pasted**

Perfect for notes and revision.

---

# 📘 **Task Description (What You Had to Build)**

You were given a challenge to **conditionally show and hide the Expense Form** in the `NewExpense` component.

### ✔ Requirements:

1. **Initially hide the Expense Form**

   * Only show an **“Add Expense”** button.

2. **When the user clicks “Add Expense”**

   * Hide the button
   * Show the **Expense Form**

3. **When the form is submitted:**

   * Send the entered expense data *upward* to `App.js`
   * **Hide the form** again
   * Show the **“Add Expense”** button again

4. **Add a Cancel Button inside the Expense Form**

   * When clicked:

     * Do NOT submit
     * Simply **close the form**
     * Show the **“Add Expense”** button again

5. **Clean up code by using inline handlers**

   * Instead of defining many separate handler functions.

---

# 🎓 **Lecture Notes (Markdown Format)**

## 📌 1. Creating State to Control Form Visibility

To conditionally render the form, we add a state in **NewExpense.js**:

```jsx
const [isEditing, setIsEditing] = useState(false);
```

* `false` → form **hidden**
* `true` → form **shown**

---

## 📌 2. Rendering Button OR Form Based on State

We want:

* If **not editing** → show **Add Expense** button
* If **editing** → show **ExpenseForm**

```jsx
{!isEditing && <button type="button">Add Expense</button>}
{isEditing && <ExpenseForm />}
```

This is conditional rendering using short-circuit logic.

---

## 📌 3. Expanding the Form When Button Is Clicked

Add `onClick`:

```jsx
<button type="button" onClick={() => setIsEditing(true)}>
  Add Expense
</button>
```

Now clicking the button switches:

```
isEditing = true
```

→ Form appears, button disappears.

---

## 📌 4. Closing the Form After Submitting Data

Inside NewExpense, the form sends the expense data upward:

```jsx
const saveExpenseDataHandler = (enteredData) => {
  props.onAddExpense(enteredData);
  setIsEditing(false); // hide form after submit
};
```

This:

* Submits data ✔
* Closes the form ✔
* Shows "Add Expense" button again ✔

---

## 📌 5. Adding the Cancel Button in ExpenseForm

In **ExpenseForm.js**, add:

```jsx
<button type="button" onClick={cancelButtonClickHandler}>
  Cancel
</button>
```

Define handler:

```jsx
const cancelButtonClickHandler = () => {
  props.onCancel();   // call parent function
};
```

---

## 📌 6. Passing Cancel Function from Parent to Child

In **NewExpense.js**:

```jsx
<ExpenseForm
  onSaveExpenseData={saveExpenseDataHandler}
  onCancel={() => setIsEditing(false)}
/>
```

Now clicking **Cancel** runs:

```
setIsEditing(false)
```

→ The form hides again.

---

## 📌 7. Optimization (Inline Arrow Functions)

The instructor removed unnecessary handler functions:

Instead of:

```jsx
const buttonClickHandler = () => {
  setIsEditing(true);
};
```

You can directly write:

```jsx
onClick={() => setIsEditing(true)}
```

Same for canceling:

```jsx
onCancel={() => setIsEditing(false)}
```

---

## 📌 8. Final Behavior Achieved

### ✔ Add Expense button shows the form

### ✔ Cancel button closes the form

### ✔ Submitting the form both:

* Sends entered data upward
* Closes the form

Everything works smoothly using React state + props.

---

# ✅ **If you want, I can also write clean final code for both components (`NewExpense.js` and `ExpenseForm.js`).**