// scripts/app.js
let transactions = [
  {
    id: Date.now(),
    date: "2025-08-01",
    description: "Sample Paycheck",
    category: "Income",
    amount: 2250.0,
    type: "income"
  },
  {
    id: Date.now() + 1,
    date: "2025-08-02",
    description: "Auto Loan Payment",
    category: "Auto Loan",
    amount: 473.0,
    type: "expense"
  }
];

// ------------------------------
// DOM elements we need to touch
const balanceEl = document.getElementById("balance-value");
const incomeEl = document.getElementById("income-value");
const expenseEl = document.getElementById("expense-value");
const txTableBody = document.querySelector(".table tbody");
const form = document.querySelector(".form");

// ------------------------------
// Helper: format number as currency
function formatCurrency(num) {
  return `$${num.toFixed(2)}`;
}

// ------------------------------
// Render overview (totals)
function renderOverview() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  incomeEl.textContent = formatCurrency(income);
  expenseEl.textContent = formatCurrency(expenses);
  balanceEl.textContent = formatCurrency(balance);
}

// ------------------------------
// Render transactions table
function renderTransactions() {
  txTableBody.innerHTML = ""; // clear old rows
  transactions.forEach(t => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.date}</td>
      <td>${t.description}</td>
      <td>${t.category}</td>
      <td class="col-right">${t.type === "expense" ? "-" : ""}${formatCurrency(t.amount)}</td>
      <td><span class="tag ${t.type === "income" ? "tag-income" : "tag-expense"}">${t.type}</span></td>
    `;
    txTableBody.appendChild(row);
  });
}

// ------------------------------
// Handle new transaction form
form.addEventListener("submit", e => {
  e.preventDefault();

  const formData = new FormData(form);
  const transaction = {
    id: Date.now(),
    date: formData.get("date"),
    description: formData.get("description"),
    category: formData.get("category"),
    amount: parseFloat(formData.get("amount")),
    type: formData.get("type")
  };

  transactions.push(transaction);
  form.reset();

  renderOverview();
  renderTransactions();
});

// ------------------------------
// Initial render
renderOverview();
renderTransactions();
