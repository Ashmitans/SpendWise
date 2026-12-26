
const expenseForm = document.querySelector("#expenseForm");

const dateInput = document.querySelector("#date");

// Setting today's date as the default date
dateInput.value = new Date().toISOString().split("T")[0];

// Handling form submission
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Getting values from the form
    const name = document.querySelector("#expenseName").value.trim();
    const category = document.querySelector("#category").value;
    const amount = Number(document.querySelector("#amount").value);
    const date = document.querySelector("#date").value;

    // Validating expense details
    if (!name || !category || !date || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    // Creating an expense object
    const transaction = {
        name: name,
        category: category,
        amount: amount,
        date: new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
    };

    // Retrieving existing transactions
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    // Adding the new transaction
    transactions.push(transaction);

    // Saving transactions in Local Storage
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Showing confirmation
    alert("Expense added successfully!");

    // Returning to dashboard
    window.location.href = "index.html";

});
