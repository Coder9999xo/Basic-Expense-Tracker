class ExpenseTracker {
    constructor() {
        this.transactions = this.loadFromStorage();
        this.initializeElements();
        this.attachEventListeners();
        this.renderTransactions();
        this.updateBalance();
    }

    initializeElements() {
        this.form = document.getElementById('expense-form');
        this.descriptionInput = document.getElementById('description');
        this.amountInput = document.getElementById('amount');
        this.typeSelect = document.getElementById('type');
        this.transactionsList = document.getElementById('transactions-list');
        this.balanceElement = document.getElementById('balance');
        this.totalIncomeElement = document.getElementById('total-income');
        this.totalExpensesElement = document.getElementById('total-expenses');
    }

    attachEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const description = this.descriptionInput.value.trim();
        const amount = parseFloat(this.amountInput.value);
        const type = this.typeSelect.value;

        if (!description || !amount || !type) {
            alert('Please fill in all fields');
            return;
        }

        if (amount <= 0) {
            alert('Amount must be greater than 0');
            return;
        }

        const transaction = {
            id: Date.now(),
            description,
            amount,
            type,
            date: new Date().toLocaleDateString()
        };

        this.addTransaction(transaction);
        this.clearForm();
    }

    addTransaction(transaction) {
        this.transactions.unshift(transaction);
        this.saveToStorage();
        this.renderTransactions();
        this.updateBalance();
    }

    renderTransactions() {
        if (this.transactions.length === 0) {
            this.transactionsList.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    No transactions yet. Add your first transaction above!
                </div>
            `;
            return;
        }

        const transactionsHTML = this.transactions.map(transaction => {
            const color = transaction.type === 'income' ? '#28a745' : '#dc3545';
            const sign = transaction.type === 'income' ? '+' : '-';
            
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; margin-bottom: 10px; background: #f8f9fa; border-radius: 4px; border-left: 4px solid ${color};">
                    <div>
                        <div style="font-weight: bold; color: #333;">${transaction.description}</div>
                        <div style="font-size: 0.9em; color: #666;">${transaction.date}</div>
                    </div>
                    <div style="font-weight: bold; font-size: 1.1em; color: ${color};">
                        ${sign}$${transaction.amount.toFixed(2)}
                    </div>
                </div>
            `;
        }).join('');

        this.transactionsList.innerHTML = transactionsHTML;
    }

    updateBalance() {
        const totals = this.transactions.reduce(
            (acc, transaction) => {
                if (transaction.type === 'income') {
                    acc.income += transaction.amount;
                } else {
                    acc.expenses += transaction.amount;
                }
                return acc;
            },
            { income: 0, expenses: 0 }
        );

        const balance = totals.income - totals.expenses;

        this.balanceElement.textContent = `$${balance.toFixed(2)}`;
        this.balanceElement.style.color = balance >= 0 ? '#28a745' : '#dc3545';

        this.totalIncomeElement.textContent = `$${totals.income.toFixed(2)}`;
        this.totalExpensesElement.textContent = `$${totals.expenses.toFixed(2)}`;
    }

    clearForm() {
        this.descriptionInput.value = '';
        this.amountInput.value = '';
        this.typeSelect.value = '';
    }

    saveToStorage() {
        localStorage.setItem('expense-tracker-data', JSON.stringify(this.transactions));
    }

    loadFromStorage() {
        const data = localStorage.getItem('expense-tracker-data');
        return data ? JSON.parse(data) : [];
    }
}

// Initialize the expense tracker when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ExpenseTracker();
});
