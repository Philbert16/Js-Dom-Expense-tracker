// State Management
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// DOM Elements
const transactionForm = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");
const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const currentDateEl = document.getElementById("currentDate");

// Initialize
function init() {
    updateDateDisplay();
    renderTransactions();
    updateBalance();
}

// Update Date in Header
function updateDateDisplay() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.innerText = new Date().toLocaleDateString(undefined, options);
}

// Render All Transactions
function renderTransactions() {
    transactionList.innerHTML = "";
    transactions.forEach(transaction => addTransactionToDOM(transaction));
}

// Add Single Transaction to DOM
function addTransactionToDOM(transaction) {
    const item = document.createElement("li");
    item.classList.add("transaction-item");
    item.dataset.id = transaction.id;

    const isIncome = transaction.type === "Income";
    const icon = isIncome ? "↑" : "↓";
    const typeClass = isIncome ? "income" : "expense";

    item.innerHTML = `
        <div class="transaction-icon ${typeClass}">${icon}</div>
        <div class="transaction-info">
            <div class="transaction-category">${transaction.category}</div>
            <div class="transaction-date">${formatDate(transaction.date)}</div>
        </div>
        <div class="transaction-amount ${typeClass}">
            ${isIncome ? '+' : '-'}$${Math.abs(transaction.amount).toFixed(2)}
        </div>
        <button class="btn-delete" title="Delete transaction">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        </button>
    `;

    // Delete Event
    item.querySelector(".btn-delete").addEventListener("click", () => {
        deleteTransaction(transaction.id);
    });

    transactionList.prepend(item);
}

// Format Date for Display
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Update Balance Summary
function updateBalance() {
    const amounts = transactions.map(t => t.type === "Income" ? parseFloat(t.amount) : -parseFloat(t.amount));
    
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    totalBalance.innerText = `$${total}`;
    totalIncome.innerText = `$${income}`;
    totalExpense.innerText = `$${expense}`;
}

// Delete Transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    init();
}

// Update Local Storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Handle Form Submission
transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        id: Math.floor(Math.random() * 100000000),
        type: transactionForm.type.value,
        amount: +transactionForm.amount.value,
        date: transactionForm.date.value,
        category: transactionForm.category.value
    };

    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateBalance();
    updateLocalStorage();

    transactionForm.reset();
});

// Run Init
init();