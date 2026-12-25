
// Selecting HTML elements
const addBtn = document.querySelector(".topbar button");
const cards = document.querySelectorAll(".card p");
const tableBody = document.querySelector("tbody");

// Getting initial financial values
let balance = Number(cards[0].textContent.replace(/[₹,]/g, ""));
let income = Number(cards[1].textContent.replace(/[₹,]/g, ""));
let expenses = Number(cards[2].textContent.replace(/[₹,]/g, ""));

// Function to format currency
function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

// Function to update dashboard
function updateDashboard() {

    balance = income - expenses;

    cards[0].textContent = formatCurrency(balance);
    cards[2].textContent = formatCurrency(expenses);

}

// Function to add expense
function addExpense() {

    // Getting expense details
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

    // Getting today's date
    const date = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    // Creating a new table row
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const categoryCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const amountCell = document.createElement("td");

    // Adding data to cells
    nameCell.textContent = name.trim();
    categoryCell.textContent = category.trim();
    dateCell.textContent = date;
    amountCell.textContent = formatCurrency(amount);

    // Adding cells to row
    row.appendChild(nameCell);
    row.appendChild(categoryCell);
    row.appendChild(dateCell);
    row.appendChild(amountCell);

    // Adding row to transaction table
    tableBody.insertBefore(row, tableBody.firstChild);

    // Updating total expenses
    expenses += amount;

    // Updating dashboard
    updateDashboard();

    alert("Expense added successfully!");

}

// Detecting button click
addBtn.addEventListener("click", addExpense);
