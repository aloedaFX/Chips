/* ========================================
   SNACK SALES & DEBTOR TRACKER - APP.JS
   Core Application Logic
   ======================================== */

// ============================================
// STATE MANAGEMENT
// ============================================

const AppState = {
    settings: {
        snackName: 'Snack',
        costPrice: 200,
        sellingPrice: 500,
    },
    transactions: [],
    debtors: [],
    currentFilter: 'all',
    selectedMonth: new Date(),
};

const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDfamNjqeldG3drFCMRGiimtF05TjXmfSg',
    authDomain: 'snack-tracker-cdb81.firebaseapp.com',
    databaseURL: 'https://snack-tracker-cdb81-default-rtdb.firebaseio.com/',
    projectId: 'snack-tracker-cdb81',
    storageBucket: 'snack-tracker-cdb81.firebasestorage.app',
    messagingSenderId: '441514751330',
    appId: '1:441514751330:web:32883a43ea969e3456a83b',
};

let firebaseDb = null;
let firebaseReady = false;

// ============================================
// DOM ELEMENTS
// ============================================

const dom = {
    // Header & Navigation
    settingsBtn: document.getElementById('settingsBtn'),
    navTabs: document.querySelectorAll('.nav-tab'),
    sections: document.querySelectorAll('.section'),

    // Stats
    todayRevenue: document.getElementById('todayRevenue'),
    monthlyRevenue: document.getElementById('monthlyRevenue'),
    monthlyProfit: document.getElementById('monthlyProfit'),
    outstandingDebt: document.getElementById('outstandingDebt'),
    totalDebtors: document.getElementById('totalDebtors'),
    totalTransactions: document.getElementById('totalTransactions'),
    monthlyUnits: document.getElementById('monthlyUnits'),
    avgSale: document.getElementById('avgSale'),
    avgProfit: document.getElementById('avgProfit'),
    dateDisplay: document.getElementById('dateDisplay'),
    selectedMonthDisplay: document.getElementById('selectedMonthDisplay'),
    prevMonthBtn: document.getElementById('prevMonthBtn'),
    nextMonthBtn: document.getElementById('nextMonthBtn'),

    // Buttons
    instantPaymentBtn: document.getElementById('instantPaymentBtn'),
    debtorBtn: document.getElementById('debtorBtn'),
    searchInput: document.getElementById('searchInput'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    printReportBtn: document.getElementById('printReportBtn'),
    clearCacheBtn: document.getElementById('clearCacheBtn'),
    clearDataBtn: document.getElementById('clearDataBtn'),

    // Containers
    debtorsContainer: document.getElementById('debtorsContainer'),
    transactionsContainer: document.getElementById('transactionsContainer'),
    debtorCount: document.getElementById('debtorCount'),

    // Modals
    paymentModal: document.getElementById('paymentModal'),
    debtorModal: document.getElementById('debtorModal'),
    settingsModal: document.getElementById('settingsModal'),
    modalOverlay: document.getElementById('modalOverlay'),

    // Payment Modal
    paymentCustomerName: document.getElementById('paymentCustomerName'),
    paymentQuantity: document.getElementById('paymentQuantity'),
    paymentUnitPrice: document.getElementById('paymentUnitPrice'),
    paymentTotalAmount: document.getElementById('paymentTotalAmount'),
    paymentProfit: document.getElementById('paymentProfit'),
    savePaymentBtn: document.getElementById('savePaymentBtn'),
    cancelPaymentBtn: document.getElementById('cancelPaymentBtn'),

    // Debtor Modal
    debtorCustomerName: document.getElementById('debtorCustomerName'),
    debtorQuantity: document.getElementById('debtorQuantity'),
    debtorAmountOwed: document.getElementById('debtorAmountOwed'),
    debtorProfit: document.getElementById('debtorProfit'),
    addDebtorBtn: document.getElementById('addDebtorBtn'),
    cancelDebtorBtn: document.getElementById('cancelDebtorBtn'),

    // Settings Modal
    snackName: document.getElementById('snackName'),
    costPrice: document.getElementById('costPrice'),
    sellingPrice: document.getElementById('sellingPrice'),
    profitPerUnit: document.getElementById('profitPerUnit'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),

    // Toast
    toast: document.getElementById('toast'),

    // Filter buttons
    filterBtns: document.querySelectorAll('.filter-btn'),
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', async () => {
    initializeFirebase();

    if (firebaseReady) {
        await loadFromFirebase();
    } else {
        showToast('Firebase is not configured. Data will not persist.', 'error');
    }

    initializeEventListeners();
    updateDashboard();
    updateDateDisplay();
    renderDebtors();
    renderTransactions();
    registerServiceWorker();
});

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
    // Navigation
    dom.navTabs.forEach(tab => {
        tab.addEventListener('click', handleNavigation);
    });

    // Buttons
    dom.settingsBtn.addEventListener('click', () => openModal(dom.settingsModal));
    dom.instantPaymentBtn.addEventListener('click', () => openModal(dom.paymentModal));
    dom.debtorBtn.addEventListener('click', () => openModal(dom.debtorModal));
    dom.prevMonthBtn.addEventListener('click', () => changeSelectedMonth(-1));
    dom.nextMonthBtn.addEventListener('click', () => changeSelectedMonth(1));

    // Payment Modal
    dom.savePaymentBtn.addEventListener('click', savePayment);
    dom.cancelPaymentBtn.addEventListener('click', () => closeModal(dom.paymentModal));
    dom.paymentQuantity.addEventListener('input', updatePaymentCalculation);

    // Debtor Modal
    dom.addDebtorBtn.addEventListener('click', saveDebtor);
    dom.cancelDebtorBtn.addEventListener('click', () => closeModal(dom.debtorModal));
    dom.debtorQuantity.addEventListener('input', updateDebtorCalculation);

    // Settings Modal
    dom.saveSettingsBtn.addEventListener('click', saveSettings);
    const settingsCloseBtn = dom.settingsModal.querySelector('.modal-close');
    settingsCloseBtn.addEventListener('click', () => closeModal(dom.settingsModal));
    dom.costPrice.addEventListener('input', updateProfitPerUnit);
    dom.sellingPrice.addEventListener('input', updateProfitPerUnit);

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal);
        });
    });

    // Modal overlay close
    dom.modalOverlay.addEventListener('click', () => {
        closeModal(dom.paymentModal);
        closeModal(dom.debtorModal);
        closeModal(dom.settingsModal);
    });

    // Search
    dom.searchInput.addEventListener('input', handleSearch);

    // Filters
    dom.filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Export buttons
    dom.exportCsvBtn.addEventListener('click', exportToCSV);
    dom.printReportBtn.addEventListener('click', printReport);
    dom.clearCacheBtn.addEventListener('click', clearCache);
    dom.clearDataBtn.addEventListener('click', clearAllData);
}

// ============================================
// NAVIGATION & MODALS
// ============================================

function handleNavigation(e) {
    const sectionId = e.target.closest('.nav-tab').dataset.section;

    // Update active tab
    dom.navTabs.forEach(tab => tab.classList.remove('active'));
    e.target.closest('.nav-tab').classList.add('active');

    // Update active section
    dom.sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    // Clear search when switching sections
    dom.searchInput.value = '';
    renderDebtors();
    renderTransactions();
}

function openModal(modal) {
    modal.classList.add('active');
    dom.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (modal === dom.settingsModal) {
        loadSettingsForm();
    }
    if (modal === dom.paymentModal) {
        dom.paymentCustomerName.focus();
        updatePaymentCalculation();
    }
    if (modal === dom.debtorModal) {
        dom.debtorCustomerName.focus();
        updateDebtorCalculation();
    }
}

function closeModal(modal) {
    modal.classList.remove('active');
    dom.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';

    // Clear forms
    if (modal === dom.paymentModal) {
        dom.paymentCustomerName.value = '';
        dom.paymentQuantity.value = '';
    }
    if (modal === dom.debtorModal) {
        dom.debtorCustomerName.value = '';
        dom.debtorQuantity.value = '';
    }
}

// ============================================
// PAYMENT FUNCTIONALITY
// ============================================

function getSelectedMonthPaidRevenueTotal() {
    return getTransactionsForSelectedMonth(AppState.transactions)
        .filter(t => t.status === 'paid')
        .reduce((sum, t) => sum + (t.revenue || 0), 0);
}

function calculateBatchProfit(revenue, priorRevenue = getSelectedMonthPaidRevenueTotal()) {
    const totalCost = AppState.settings.costPrice;
    const projectedRevenue = priorRevenue + revenue;
    return projectedRevenue - totalCost;
}

function getMonthBounds(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    return {
        start: new Date(year, month, 1),
        end: new Date(year, month + 1, 1),
    };
}

function getTransactionsForSelectedMonth(transactions = AppState.transactions) {
    const { start, end } = getMonthBounds(AppState.selectedMonth);
    return transactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        return transactionDate >= start && transactionDate < end;
    });
}

function getMonthLabel(date) {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function updateMonthNavigation() {
    dom.selectedMonthDisplay.textContent = getMonthLabel(AppState.selectedMonth);

    const now = new Date();
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const selectedMonth = new Date(AppState.selectedMonth.getFullYear(), AppState.selectedMonth.getMonth(), 1);

    dom.nextMonthBtn.disabled = selectedMonth.getTime() >= currentMonth.getTime();
}

function changeSelectedMonth(offset) {
    const nextMonth = new Date(AppState.selectedMonth.getFullYear(), AppState.selectedMonth.getMonth() + offset, 1);
    AppState.selectedMonth = nextMonth;
    updateDashboard();
    renderTransactions(dom.searchInput.value, AppState.currentFilter);
    updateMonthNavigation();
}

function updatePaymentCalculation() {
    const quantity = parseFloat(dom.paymentQuantity.value) || 0;
    const totalAmount = quantity * AppState.settings.sellingPrice;
    const profit = calculateBatchProfit(totalAmount);

    dom.paymentUnitPrice.textContent = formatCurrency(AppState.settings.sellingPrice);
    dom.paymentTotalAmount.textContent = formatCurrency(totalAmount);
    dom.paymentProfit.textContent = formatCurrency(profit);
}

async function savePayment() {
    const customerName = dom.paymentCustomerName.value.trim();
    const quantity = parseFloat(dom.paymentQuantity.value);

    if (!customerName || !quantity || quantity <= 0) {
        showToast('Please fill all fields correctly', 'error');
        return;
    }

    const revenue = quantity * AppState.settings.sellingPrice;
    const profit = calculateBatchProfit(revenue);

    const transaction = {
        id: generateId(),
        customerName,
        quantity,
        revenue,
        profit,
        date: new Date().toISOString(),
        status: 'paid',
        type: 'payment',
    };

    AppState.transactions.push(transaction);
    await saveData();
    updateDashboard();
    renderTransactions();

    showToast('✓ Sale Recorded Successfully', 'success');
    requestAnimationFrame(() => closeModal(dom.paymentModal));
}

// ============================================
// DEBTOR FUNCTIONALITY
// ============================================

function updateDebtorCalculation() {
    const quantity = parseFloat(dom.debtorQuantity.value) || 0;
    const amountOwed = quantity * AppState.settings.sellingPrice;
    const profit = calculateBatchProfit(amountOwed);

    dom.debtorAmountOwed.textContent = formatCurrency(amountOwed);
    dom.debtorProfit.textContent = formatCurrency(profit);
}

async function saveDebtor() {
    const customerName = dom.debtorCustomerName.value.trim();
    const quantity = parseFloat(dom.debtorQuantity.value);

    if (!customerName || !quantity || quantity <= 0) {
        showToast('Please fill all fields correctly', 'error');
        return;
    }

    const amountOwed = quantity * AppState.settings.sellingPrice;
    const profitExpected = calculateBatchProfit(amountOwed);

    const debtor = {
        id: generateId(),
        customerName,
        quantity,
        amountOwed,
        profitExpected,
        dateCreated: new Date().toISOString(),
        status: 'owing',
    };

    AppState.debtors.push(debtor);
    
    // Also add to transactions
    const transaction = {
        id: generateId(),
        customerName,
        quantity,
        revenue: amountOwed,
        profit: profitExpected,
        date: new Date().toISOString(),
        status: 'owing',
        type: 'debtor',
    };
    AppState.transactions.push(transaction);

    await saveData();
    updateDashboard();
    renderDebtors();
    renderTransactions();

    showToast('📋 Debtor Added Successfully', 'success');
    requestAnimationFrame(() => closeModal(dom.debtorModal));
}

async function markDebtorAsPaid(debtorId) {
    const debtorIndex = AppState.debtors.findIndex(d => d.id === debtorId);
    if (debtorIndex === -1) return;

    const debtor = AppState.debtors[debtorIndex];

    // Add payment transaction
    const transaction = {
        id: generateId(),
        customerName: debtor.customerName,
        quantity: debtor.quantity,
        revenue: debtor.amountOwed,
        profit: calculateBatchProfit(debtor.amountOwed),
        date: new Date().toISOString(),
        status: 'paid',
        type: 'payment_from_debt',
    };

    AppState.transactions.push(transaction);

    // Remove from debtors
    AppState.debtors.splice(debtorIndex, 1);

    await saveData();
    updateDashboard();
    renderDebtors();
    renderTransactions();

    showToast('✓ Payment Confirmed', 'success');
}

async function deleteDebtor(debtorId) {
    if (confirm('Delete this debtor record?')) {
        AppState.debtors = AppState.debtors.filter(d => d.id !== debtorId);
        
        // Also remove from transactions
        AppState.transactions = AppState.transactions.filter(t => 
            !(t.type === 'debtor' && AppState.debtors.every(d => d.customerName !== t.customerName))
        );

        await saveData();
        updateDashboard();
        renderDebtors();
        renderTransactions();

        showToast('🗑️ Debtor Deleted', 'success');
    }
}

// ============================================
// SETTINGS FUNCTIONALITY
// ============================================

function loadSettingsForm() {
    dom.snackName.value = AppState.settings.snackName;
    dom.costPrice.value = AppState.settings.costPrice;
    dom.sellingPrice.value = AppState.settings.sellingPrice;
    updateProfitPerUnit();
}

function saveSettings() {
    const snackName = dom.snackName.value.trim();
    const costPrice = parseFloat(dom.costPrice.value);
    const sellingPrice = parseFloat(dom.sellingPrice.value);

    if (!snackName || costPrice < 0 || sellingPrice < 0) {
        showToast('Please check your settings', 'error');
        return;
    }

    AppState.settings = {
        snackName,
        costPrice,
        sellingPrice,
    };

    saveData();
    updateDashboard();
    showToast('⚙️ Settings Saved', 'success');
    requestAnimationFrame(() => closeModal(dom.settingsModal));
}

function updateProfitPerUnit() {
    const costPrice = parseFloat(dom.costPrice.value) || 0;
    const sellingPrice = parseFloat(dom.sellingPrice.value) || 0;
    const projectedProfit = (sellingPrice > 0 ? sellingPrice : 0) - costPrice;
    dom.profitPerUnit.textContent = formatCurrency(projectedProfit);
}

// ============================================
// RENDERING
// ============================================

function renderDebtors(searchQuery = '') {
    let debtors = [...AppState.debtors];

    if (searchQuery) {
        debtors = debtors.filter(d =>
            d.customerName.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    dom.debtorCount.textContent = debtors.length;

    if (debtors.length === 0) {
        dom.debtorsContainer.innerHTML = '<div class="empty-state"><p>No debtors yet</p></div>';
        return;
    }

    const html = `
        <table class="debtors-table">
            <thead>
                <tr>
                    <th>Customer Name</th>
                    <th>Qty</th>
                    <th>Amount Owed</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${debtors.map(debtor => `
                    <tr>
                        <td><strong>${escapeHtml(debtor.customerName)}</strong></td>
                        <td>${debtor.quantity}</td>
                        <td class="table-amount">${formatCurrency(debtor.amountOwed)}</td>
                        <td>${formatDate(debtor.dateCreated)}</td>
                        <td>
                            <div class="table-actions">
                                <button class="btn-small btn-paid" onclick="markDebtorAsPaid('${debtor.id}')">Paid</button>
                                <button class="btn-small btn-delete" onclick="deleteDebtor('${debtor.id}')">Delete</button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    dom.debtorsContainer.innerHTML = html;
}

function renderTransactions(searchQuery = '', filterType = 'all') {
    let transactions = getTransactionsForSelectedMonth(AppState.transactions);

    // Filter by status
    if (filterType === 'paid') {
        transactions = transactions.filter(t => t.status === 'paid');
    } else if (filterType === 'owing') {
        transactions = transactions.filter(t => t.status === 'owing');
    }

    // Filter by search
    if (searchQuery) {
        transactions = transactions.filter(t =>
            t.customerName.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    // Sort by date (newest first)
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (transactions.length === 0) {
        dom.transactionsContainer.innerHTML = '<div class="empty-state"><p>No transactions yet</p></div>';
        return;
    }

    const html = `
        <table class="transactions-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Qty</th>
                    <th>Revenue</th>
                    <th>Profit</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${transactions.map(transaction => `
                    <tr>
                        <td><strong>${escapeHtml(transaction.customerName)}</strong></td>
                        <td>${transaction.quantity}</td>
                        <td class="table-amount">${formatCurrency(transaction.revenue)}</td>
                        <td class="table-amount">${formatCurrency(transaction.profit)}</td>
                        <td>${formatDate(transaction.date)}</td>
                        <td>
                            <span class="status-badge status-${transaction.status}">
                                ${transaction.status === 'paid' ? '✓ Paid' : '⏳ Owing'}
                            </span>
                        </td>
                        <td>
                            <div class="table-actions">
                                ${transaction.status === 'paid' ? `<button class="btn-small btn-delete" onclick="deleteTransaction('${transaction.id}')">Delete</button>` : ''}
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    dom.transactionsContainer.innerHTML = html;
}

// ============================================
// DASHBOARD UPDATES
// ============================================

function updateDashboard() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const monthlyTransactions = getTransactionsForSelectedMonth(AppState.transactions).filter(t => t.status === 'paid');

    // Today's Revenue
    const todayTransactions = AppState.transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate >= todayStart && t.status === 'paid';
    });
    const todayRevenue = todayTransactions.reduce((sum, t) => sum + t.revenue, 0);
    dom.todayRevenue.textContent = formatCurrency(todayRevenue);

    // Monthly Revenue (Paid only)
    const monthlyRevenue = monthlyTransactions.reduce((sum, t) => sum + t.revenue, 0);
    dom.monthlyRevenue.textContent = formatCurrency(monthlyRevenue);

    // Monthly Profit (Paid only)
    const monthlyProfit = monthlyRevenue - AppState.settings.costPrice;
    dom.monthlyProfit.textContent = formatCurrency(monthlyProfit);

    // Outstanding Debt
    const outstandingDebt = AppState.debtors.reduce((sum, d) => sum + d.amountOwed, 0);
    dom.outstandingDebt.textContent = formatCurrency(outstandingDebt);

    // Total Debtors
    dom.totalDebtors.textContent = AppState.debtors.length;

    // Total Transactions
    dom.totalTransactions.textContent = AppState.transactions.length;

    // Monthly Units Sold
    const monthlyUnits = monthlyTransactions.reduce((sum, t) => sum + t.quantity, 0);
    dom.monthlyUnits.textContent = monthlyUnits;

    // Average Sale & Profit
    const avgSale = monthlyTransactions.length > 0 
        ? monthlyRevenue / monthlyTransactions.length 
        : 0;
    const avgProfit = monthlyTransactions.length > 0 
        ? monthlyProfit / monthlyTransactions.length 
        : 0;
    
    dom.avgSale.textContent = formatCurrency(avgSale);
    dom.avgProfit.textContent = formatCurrency(avgProfit);
}

function updateDateDisplay() {
    dom.dateDisplay.textContent = getMonthLabel(AppState.selectedMonth);
    updateMonthNavigation();
}

// ============================================
// SEARCH & FILTER
// ============================================

function handleSearch(e) {
    const searchQuery = e.target.value.toLowerCase().trim();
    const activeSection = document.querySelector('.section.active');

    if (activeSection.id === 'dashboardSection') {
        // Search in both debtors and transactions from dashboard
        const allResults = {
            debtors: AppState.debtors.filter(d => d.customerName.toLowerCase().includes(searchQuery)),
            transactions: AppState.transactions.filter(t => t.customerName.toLowerCase().includes(searchQuery))
        };
        
        if (searchQuery) {
            renderSearchResults(allResults, searchQuery);
        } else {
            renderTransactions('', AppState.currentFilter);
        }
    } else if (activeSection.id === 'debtorsSection') {
        renderDebtors(searchQuery);
    } else if (activeSection.id === 'transactionsSection') {
        renderTransactions(searchQuery, AppState.currentFilter);
    }
}

function renderSearchResults(results, searchQuery) {
    const html = `
        <div class="search-results-container">
            ${results.debtors.length > 0 ? `
                <div class="search-result-section">
                    <h3>📋 Debtors (${results.debtors.length})</h3>
                    <table class="debtors-table">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Qty</th>
                                <th>Amount Owed</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${results.debtors.map(debtor => `
                                <tr>
                                    <td><strong>${escapeHtml(debtor.customerName)}</strong></td>
                                    <td>${debtor.quantity}</td>
                                    <td class="table-amount">${formatCurrency(debtor.amountOwed)}</td>
                                    <td>${formatDate(debtor.dateCreated)}</td>
                                    <td>
                                        <div class="table-actions">
                                            <button class="btn-small btn-paid" onclick="markDebtorAsPaid('${debtor.id}')">Paid</button>
                                            <button class="btn-small btn-delete" onclick="deleteDebtor('${debtor.id}')">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}
            
            ${results.transactions.length > 0 ? `
                <div class="search-result-section">
                    <h3>📝 Transactions (${results.transactions.length})</h3>
                    <table class="transactions-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Qty</th>
                                <th>Revenue</th>
                                <th>Profit</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${results.transactions.map(transaction => `
                                <tr>
                                    <td><strong>${escapeHtml(transaction.customerName)}</strong></td>
                                    <td>${transaction.quantity}</td>
                                    <td class="table-amount">${formatCurrency(transaction.revenue)}</td>
                                    <td class="table-amount">${formatCurrency(transaction.profit)}</td>
                                    <td>${formatDate(transaction.date)}</td>
                                    <td>
                                        <span class="status-badge status-${transaction.status}">
                                            ${transaction.status === 'paid' ? '✓ Paid' : '⏳ Owing'}
                                        </span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}
            
            ${results.debtors.length === 0 && results.transactions.length === 0 ? `
                <div class="empty-state">
                    <p>No results found for "${escapeHtml(searchQuery)}"</p>
                </div>
            ` : ''}
        </div>
    `;
    
    dom.transactionsContainer.innerHTML = html;
}

function handleFilter(e) {
    const filterType = e.target.dataset.filter;
    AppState.currentFilter = filterType;

    // Update active button
    dom.filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Re-render with new filter
    renderTransactions(dom.searchInput.value, filterType);
}

// ============================================
// EXPORT & PRINT
// ============================================

function exportToCSV() {
    let csv = 'Snack Sales & Debtor Tracker Report\n';
    csv += `Generated: ${new Date().toLocaleString()}\n`;
    csv += `Snack: ${AppState.settings.snackName}\n`;
    csv += `Cost Price: ₦${AppState.settings.costPrice}\n`;
    csv += `Selling Price: ₦${AppState.settings.sellingPrice}\n\n`;

    csv += 'TRANSACTIONS\n';
    csv += 'Customer Name,Quantity,Revenue,Profit,Date,Status\n';
    AppState.transactions.forEach(t => {
        csv += `"${t.customerName}",${t.quantity},${t.revenue},${t.profit},"${formatDate(t.date)}",${t.status}\n`;
    });

    csv += '\n\nDEBTORS\n';
    csv += 'Customer Name,Quantity,Amount Owed,Date Created\n';
    AppState.debtors.forEach(d => {
        csv += `"${d.customerName}",${d.quantity},${d.amountOwed},"${formatDate(d.dateCreated)}"\n`;
    });

    // Download CSV
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `snack-tracker-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showToast('📥 CSV Exported Successfully', 'success');
}

function printReport() {
    const now = new Date();
    const monthlyTransactions = getTransactionsForSelectedMonth(AppState.transactions).filter(t => t.status === 'paid');
    
    const monthlyRevenue = monthlyTransactions.reduce((sum, t) => sum + t.revenue, 0);
    const monthlyProfit = monthlyTransactions.reduce((sum, t) => sum + t.profit, 0);
    const outstandingDebt = AppState.debtors.reduce((sum, d) => sum + d.amountOwed, 0);

    let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Snack Tracker Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #22c55e; text-align: center; }
                h2 { color: #22c55e; margin-top: 20px; border-bottom: 2px solid #22c55e; }
                .info { margin: 20px 0; }
                .info p { margin: 5px 0; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th { background: #22c55e; color: white; padding: 10px; text-align: left; }
                td { border: 1px solid #ddd; padding: 10px; }
                tr:nth-child(even) { background: #f5f5f5; }
                .summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; }
                .summary-item { border: 1px solid #ddd; padding: 15px; text-align: center; }
                .summary-label { font-weight: bold; color: #666; margin-bottom: 5px; }
                .summary-value { font-size: 24px; font-weight: bold; color: #22c55e; }
            </style>
        </head>
        <body>
            <h1>📊 ${AppState.settings.snackName} - Monthly Report</h1>
            
            <div class="info">
                <p><strong>Report Date:</strong> ${now.toLocaleString()}</p>
                <p><strong>Snack Name:</strong> ${AppState.settings.snackName}</p>
                <p><strong>Cost Price:</strong> ₦${AppState.settings.costPrice}</p>
                <p><strong>Selling Price:</strong> ₦${AppState.settings.sellingPrice}</p>
            </div>

            <div class="summary">
                <div class="summary-item">
                    <div class="summary-label">Monthly Revenue</div>
                    <div class="summary-value">₦${formatCurrency(monthlyRevenue).replace('₦', '')}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">Monthly Profit</div>
                    <div class="summary-value">₦${formatCurrency(monthlyProfit).replace('₦', '')}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-label">Outstanding Debt</div>
                    <div class="summary-value">₦${formatCurrency(outstandingDebt).replace('₦', '')}</div>
                </div>
            </div>

            <h2>Transactions</h2>
            <table>
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Quantity</th>
                        <th>Revenue</th>
                        <th>Profit</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${AppState.transactions.map(t => `
                        <tr>
                            <td>${escapeHtml(t.customerName)}</td>
                            <td>${t.quantity}</td>
                            <td>₦${formatCurrency(t.revenue).replace('₦', '')}</td>
                            <td>₦${formatCurrency(t.profit).replace('₦', '')}</td>
                            <td>${formatDate(t.date)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            ${AppState.debtors.length > 0 ? `
                <h2>Outstanding Debtors</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Customer Name</th>
                            <th>Quantity</th>
                            <th>Amount Owed</th>
                            <th>Date Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${AppState.debtors.map(d => `
                            <tr>
                                <td>${escapeHtml(d.customerName)}</td>
                                <td>${d.quantity}</td>
                                <td>₦${formatCurrency(d.amountOwed).replace('₦', '')}</td>
                                <td>${formatDate(d.dateCreated)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            ` : ''}

            <script>
                window.print();
                window.onafterprint = () => window.close();
            </script>
        </body>
        </html>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(html);
    printWindow.document.close();

    showToast('🖨️ Print Dialog Opened', 'success');
}

// ============================================
// DATA MANAGEMENT
// ============================================

async function clearCache() {
    if (confirm('🔄 This will refresh your app by clearing local cache. Your data on the server will be reloaded. Continue?')) {
        try {
            // Clear any local variables and reload from Firebase
            AppState.transactions = [];
            AppState.debtors = [];
            AppState.settings = {
                snackName: 'Snack',
                costPrice: 200,
                sellingPrice: 500,
            };
            
            // Reload from Firebase
            await loadFromFirebase();
            showToast('✓ Cache Cleared & Data Reloaded', 'success');
        } catch (error) {
            showToast('Error refreshing data. Please reload the app.', 'error');
        }
    }
}

async function deleteTransaction(transactionId) {
    if (confirm('❌ Delete this transaction? This cannot be undone.')) {
        const transactionIndex = AppState.transactions.findIndex(t => t.id === transactionId);
        if (transactionIndex !== -1) {
            AppState.transactions.splice(transactionIndex, 1);
            
            await saveData();
            updateDashboard();
            renderTransactions();
            showToast('✓ Transaction Deleted', 'success');
        }
    }
}

async function clearAllData() {
    if (confirm('⚠️ This will delete ALL data. Are you sure?')) {
        if (confirm('This action cannot be undone. Are you really sure?')) {
            AppState.transactions = [];
            AppState.debtors = [];
            await saveData();
            updateDashboard();
            renderDebtors();
            renderTransactions();
            showToast('🗑️ All Data Cleared', 'success');
        }
    }
}

function initializeFirebase() {
    const isConfigured = FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.includes('YOUR_') &&
        FIREBASE_CONFIG.databaseURL && !FIREBASE_CONFIG.databaseURL.includes('YOUR_');

    if (!isConfigured || !window.firebase) {
        return;
    }

    try {
        if (!window.firebase.apps.length) {
            window.firebase.initializeApp(FIREBASE_CONFIG);
        }
        firebaseDb = window.firebase.database();
        firebaseReady = true;
    } catch (error) {
        console.warn('Firebase could not be initialized. Falling back to local storage.', error);
        firebaseReady = false;
    }
}

async function saveToFirebase() {
    if (!firebaseReady || !firebaseDb) {
        return;
    }

    try {
        const data = {
            settings: AppState.settings,
            transactions: AppState.transactions,
            debtors: AppState.debtors,
            updatedAt: new Date().toISOString(),
        };

        await firebaseDb.ref('snackTrackerData').set(data);
    } catch (error) {
        console.warn('Firebase sync failed. Data was not saved.', error);
        showToast('Firebase sync failed. Check your configuration.', 'error');
    }
}

async function loadFromFirebase() {
    if (!firebaseReady || !firebaseDb) {
        return;
    }

    try {
        const snapshot = await firebaseDb.ref('snackTrackerData').once('value');
        const data = snapshot.val();

        if (data) {
            AppState.settings = data.settings || AppState.settings;
            AppState.transactions = data.transactions || [];
            AppState.debtors = data.debtors || [];
            updateDashboard();
            renderDebtors();
            renderTransactions();
        } else {
            await saveToFirebase();
        }
    } catch (error) {
        console.warn('Firebase load failed. Using local data instead.', error);
    }
}

async function saveData() {
    if (firebaseReady) {
        await saveToFirebase();
    } else {
        console.warn('Firebase not available. Data will not persist.');
        showToast('Firebase is not configured. Data cannot persist.', 'error');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatCurrency(amount) {
    return '₦' + amount.toLocaleString('en-NG', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
        month: 'short',
        day: 'numeric',
        year: '2-digit',
    });
}

function generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message, type = 'success') {
    dom.toast.textContent = message;
    dom.toast.className = 'toast show ' + type;

    setTimeout(() => {
        dom.toast.classList.remove('show');
    }, 3000);
}

// ============================================
// PWA SERVICE WORKER
// ============================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Install PWA prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

// Optional: Add install button
window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    showToast('📱 App Installed Successfully!', 'success');
});
