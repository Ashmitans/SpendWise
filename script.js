
// Selecting HTML elements
const addBtn = document.querySelector(".topbar button");
const cards = document.querySelectorAll(".card p");
const tableBody = document.querySelector("tbody");

// Getting initial financial values
let balance = Number(cards[0].textContent.replace(/[₹,]/g, ""));
let income = Number(cards[1].textContent.replace(/[₹,]/g, ""));
let expenses = Number(cards[2].textContent.replace(/[₹,]/g, ""));

// Loading saved transactions from Local Storage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Formatting currency
function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

// Updating dashboard
function updateDashboard() {
    balance = income - expenses;

    cards[0].textContent = formatCurrency(balance);
    cards[2].textContent = formatCurrency(expenses);
}

// Creating and displaying a transaction row
function displayTransaction(transaction) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const categoryCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const amountCell = document.createElement("td");

    nameCell.textContent = transaction.name;
    categoryCell.textContent = transaction.category;
    dateCell.textContent = transaction.date;
    amountCell.textContent = formatCurrency(transaction.amount);

    row.appendChild(nameCell);
    row.appendChild(categoryCell);
    row.appendChild(dateCell);
    row.appendChild(amountCell);

    tableBody.insertBefore(row, tableBody.firstChild);
}

// Displaying previously saved transactions
transactions.forEach(displayTransaction);

// Calculating total saved expenses
transactions.forEach(function(transaction) {
    expenses += transaction.amount;
});

// Updating dashboard when website opens
updateDashboard();

// Adding a new expense
function addExpense() {
    const name = prompt("Enter expense name:");

    if (name === null || name.trim() === "") {
        alert("Please enter an expense name.");
        return;
    }

    const category = prompt("Enter expense category:");

    if (category === null || category.trim() === "") {
        alert("Please enter a category.");
        return;
    }

    const amount = Number(prompt("Enter expense amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    const date = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    // Creating an expense object
    const transaction = {
        name: name.trim(),
        category: category.trim(),
        date: date,
        amount: amount
    };

    // Adding transaction to array
    transactions.push(transaction);

    // Saving transactions in Local Storage
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Displaying the new transaction
    displayTransaction(transaction);

    // Updating total expenses
    expenses += amount;

    // Updating dashboard
    updateDashboard();

    alert("Expense added successfully!");
}

// Detecting button click
addBtn.addEventListener("click", addExpense);