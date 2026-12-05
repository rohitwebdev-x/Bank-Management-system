// ==================== DATA ====================
let customers = [];
let transactions = []; // global list of all transactions for receipts

const ADMIN_USER = "bankadmin";
const ADMIN_PASS = "admin123";

// Load from localStorage
function loadData() {
  const savedCustomers = localStorage.getItem("bank_customers");
  const savedTxns = localStorage.getItem("bank_transactions");

  let needSample = false;
  if (savedCustomers) {
    customers = JSON.parse(savedCustomers);
    // If old data (no aadhaar), reset to new sample data
    if (customers.length === 0 || !customers[0].aadhaar) {
      needSample = true;
    }
  } else {
    needSample = true;
  }

  if (needSample) {
    customers = [
      {
        accountNumber: "123456789012",
        name: "Rohit Kumar",
        accType: "Savings",
        aadhaar: "123456789012",
        address: "12, MG Road, Delhi",
        branch: "Main Branch",
        phone: "9876543210",
        balance: 34500,
        createdAt: "2025-05-10"
      },
      {
        accountNumber: "987654321098",
        name: "Priya Sharma",
        accType: "Current",
        aadhaar: "987654321098",
        address: "45, Park Street, Mumbai",
        branch: "City Branch",
        phone: "9123456780",
        balance: 58200,
        createdAt: "2025-04-15"
      },
      {
        accountNumber: "456789123456",
        name: "Amit Patel",
        accType: "Savings",
        aadhaar: "456789123456",
        address: "78, Ring Road, Ahmedabad",
        branch: "Main Branch",
        phone: "9988776655",
        balance: 12800,
        createdAt: "2025-03-20"
      }
    ];
    saveData();
  }

  if (savedTxns) {
    transactions = JSON.parse(savedTxns);
  } else {
    // Sample transactions for Rohit
    transactions = [
      {
        id: "DEP202505101000",
        accountNumber: "123456789012",
        type: "Deposit",
        amount: 5000,
        balanceAfter: 30000,
        mode: "Cash",
        date: "2025-05-10",
        time: "10:00:00",
        description: "Opening / Deposit"
      },
      {
        id: "WDR202505111105",
        accountNumber: "123456789012",
        type: "Withdrawal",
        amount: 2000,
        balanceAfter: 28000,
        mode: "Cash",
        date: "2025-05-11",
        time: "11:05:33",
        description: "Cash Withdrawal"
      },
      {
        id: "TXN202505121204",
        accountNumber: "123456789012",
        type: "Fund Transfer",
        amount: 3500,
        balanceAfter: 24500,
        mode: "Online",
        date: "2025-05-12",
        time: "12:04:44",
        description: "Fund Transfer"
      },
      {
        id: "DEP202505121130",
        accountNumber: "123456789012",
        type: "Deposit",
        amount: 10000,
        balanceAfter: 34500,
        mode: "Cash",
        date: "2025-05-12",
        time: "11:30:21",
        description: "Cash Deposit"
      }
    ];
    saveData();
  }
}

function saveData() {
  localStorage.setItem("bank_customers", JSON.stringify(customers));
  localStorage.setItem("bank_transactions", JSON.stringify(transactions));
}

// ==================== UTILS ====================
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast show " + type;
  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

function formatCurrency(num) {
  return "₹ " + Number(num).toLocaleString("en-IN");
}

function generateAccountNumber() {
  let acc;
  do {
    acc = "1" + Math.floor(10000000000 + Math.random() * 90000000000).toString();
  } while (customers.find(c => c.accountNumber === acc));
  return acc;
}

function generateTxnId(prefix) {
  const now = new Date();
  const d = now.toISOString().slice(0, 10).replace(/-/g, "");
  const t = now.toTimeString().slice(0, 8).replace(/:/g, "");
  return prefix + d + t + Math.floor(Math.random() * 100);
}

function getCurrentDateTime() {
  const now = new Date();
  const date = now.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, "/");
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  return { date, time, isoDate: now.toISOString().slice(0, 10) };
}

function updateDateTime() {
  const now = new Date();
  document.getElementById("currentTime").textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  document.getElementById("currentDate").textContent = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function numberToWords(num) {
  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  if (num === 0) return "Zero";
  if (num < 20) return a[num];
  if (num < 100) return b[Math.floor(num / 10)] + (num % 10 ? " " + a[num % 10] : "");
  if (num < 1000) return a[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + numberToWords(num % 100) : "");
  if (num < 100000) return numberToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + numberToWords(num % 1000) : "");
  if (num < 10000000) return numberToWords(Math.floor(num / 100000)) + " Lakh" + (num % 100000 ? " " + numberToWords(num % 100000) : "");
  return numberToWords(Math.floor(num / 10000000)) + " Crore" + (num % 10000000 ? " " + numberToWords(num % 10000000) : "");
}

// ==================== AUTH ====================
function handleLogin() {
  const user = document.getElementById("loginUsername").value.trim();
  const pass = document.getElementById("loginPassword").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").style.display = "flex";
    document.getElementById("adminName").textContent = user;
    document.getElementById("welcomeName").textContent = user;
    updateDashboard();
    renderCustomers();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    showToast("Login successful! Welcome " + user);
  } else {
    showToast("Invalid username or password", "error");
  }
}

function handleLogout() {
  document.getElementById("mainApp").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("loginPassword").value = "";
  showToast("Logged out successfully");
}

// ==================== NAVIGATION ====================
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + pageId).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const navBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (navBtn) navBtn.classList.add("active");

  // Close sidebar on mobile
  document.querySelector(".sidebar").classList.remove("open");

  if (pageId === "dashboard") updateDashboard();
  if (pageId === "customers") renderCustomers();
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("open");
}

// ==================== DASHBOARD ====================
function updateDashboard() {
  const totalCustomers = customers.length;
  let totalDeposits = 0;
  let totalWithdrawals = 0;
  let totalBalance = 0;

  customers.forEach(c => {
    totalBalance += c.balance;
  });

  transactions.forEach(t => {
    if (t.type === "Deposit") totalDeposits += t.amount;
    if (t.type === "Withdrawal") totalWithdrawals += t.amount;
  });

  document.getElementById("statCustomers").textContent = totalCustomers;
  document.getElementById("statDeposits").textContent = formatCurrency(totalDeposits);
  document.getElementById("statWithdrawals").textContent = formatCurrency(totalWithdrawals);
  document.getElementById("statBalance").textContent = formatCurrency(totalBalance);
}

// ==================== CUSTOMERS ====================
function renderCustomers() {
  const search = (document.getElementById("searchCustomer")?.value || "").toLowerCase();
  const tbody = document.getElementById("customersTableBody");
  tbody.innerHTML = "";

  const filtered = customers.filter(
    c =>
      c.name.toLowerCase().includes(search) ||
      c.accountNumber.includes(search) ||
      (c.aadhaar && c.aadhaar.includes(search))
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#94a3b8;">No customers found</td></tr>`;
    return;
  }

  filtered.forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.accountNumber}</td>
      <td>${c.name}</td>
      <td>${c.accType || "Savings"}</td>
      <td>${c.aadhaar || "-"}</td>
      <td>${c.branch}</td>
      <td>${formatCurrency(c.balance)}</td>
      <td>
        <button class="btn-sm btn-view" onclick="viewCustomer('${c.accountNumber}')">View</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function viewCustomer(accNo) {
  const c = customers.find(x => x.accountNumber === accNo);
  if (!c) return;
  alert(
    `Account Details\n\n` +
    `Name: ${c.name}\n` +
    `Account No: ${c.accountNumber}\n` +
    `Account Type: ${c.accType || "Savings"}\n` +
    `Aadhaar: ${c.aadhaar || "-"}\n` +
    `Address: ${c.address || "-"}\n` +
    `Branch: ${c.branch}\n` +
    `Phone: ${c.phone}\n` +
    `Balance: ${formatCurrency(c.balance)}\n` +
    `Opened: ${c.createdAt}`
  );
}

function addCustomer() {
  const name = document.getElementById("newName").value.trim();
  const accType = document.getElementById("newAccType").value;
  const aadhaar = document.getElementById("newAadhaar").value.trim();
  const address = document.getElementById("newAddress").value.trim();
  const branch = document.getElementById("newBranch").value;
  const deposit = Number(document.getElementById("newDeposit").value);
  const phone = document.getElementById("newPhone").value.trim();

  if (!name || !phone || !aadhaar || !address) {
    showToast("Please fill all required fields", "error");
    return;
  }
  if (!/^\d{12}$/.test(aadhaar)) {
    showToast("Enter valid 12-digit Aadhaar number", "error");
    return;
  }
  if (customers.find(c => c.aadhaar === aadhaar)) {
    showToast("Aadhaar number already registered", "error");
    return;
  }
  if (deposit < 500) {
    showToast("Minimum initial deposit is ₹500", "error");
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    showToast("Enter valid 10-digit phone number", "error");
    return;
  }

  const accNo = generateAccountNumber();
  const { isoDate } = getCurrentDateTime();

  const newCust = {
    accountNumber: accNo,
    name,
    accType,
    aadhaar,
    address,
    branch,
    phone,
    balance: deposit,
    createdAt: isoDate
  };

  customers.push(newCust);

  // Opening transaction
  const txnId = generateTxnId("DEP");
  const { time } = getCurrentDateTime();
  transactions.push({
    id: txnId,
    accountNumber: accNo,
    type: "Deposit",
    amount: deposit,
    balanceAfter: deposit,
    mode: "Cash",
    date: isoDate,
    time,
    description: "Opening Deposit"
  });

  saveData();
  updateDashboard();

  // Clear form
  document.getElementById("newName").value = "";
  document.getElementById("newAadhaar").value = "";
  document.getElementById("newAddress").value = "";
  document.getElementById("newDeposit").value = "";
  document.getElementById("newPhone").value = "";

  showToast(`Account created! Acc No: ${accNo}`);
  showPage("customers");
}

function removeCustomer() {
  const accNo = document.getElementById("removeAccNo").value.trim();
  const aadhaar = document.getElementById("removeAadhaar").value.trim();

  if (!accNo || !aadhaar) {
    showToast("Account Number aur Aadhaar Number dono zaroori hain", "error");
    return;
  }

  const idx = customers.findIndex(c => c.accountNumber === accNo && c.aadhaar === aadhaar);
  if (idx === -1) {
    showToast("Account Number aur Aadhaar match nahi hue", "error");
    return;
  }

  if (confirm(`Remove account of ${customers[idx].name}?`)) {
    customers.splice(idx, 1);
    saveData();
    updateDashboard();
    document.getElementById("removeAccNo").value = "";
    document.getElementById("removeAadhaar").value = "";
    showToast("Customer removed successfully");
  }
}

// ==================== DEPOSIT ====================
function doDeposit() {
  const accNo = document.getElementById("depAccNo").value.trim();
  const amount = Number(document.getElementById("depAmount").value);
  const mode = document.getElementById("depType").value;

  if (!accNo || !amount || amount <= 0) {
    showToast("Enter valid account number and amount", "error");
    return;
  }

  const cust = customers.find(c => c.accountNumber === accNo);
  if (!cust) {
    showToast("Account not found", "error");
    return;
  }

  cust.balance += amount;

  const txnId = generateTxnId("DEP");
  const { date, time, isoDate } = getCurrentDateTime();

  transactions.push({
    id: txnId,
    accountNumber: accNo,
    type: "Deposit",
    amount,
    balanceAfter: cust.balance,
    mode,
    date: isoDate,
    time,
    description: mode + " Deposit"
  });

  saveData();
  updateDashboard();

  document.getElementById("depAccNo").value = "";
  document.getElementById("depAmount").value = "";

  showToast(`₹${amount.toLocaleString("en-IN")} deposited. Txn ID: ${txnId}`);
  
  // Auto show receipt
  document.getElementById("receiptTxnId").value = txnId;
  showPage("receipt");
  showReceipt();
}

// ==================== WITHDRAWAL ====================
function doWithdrawal() {
  const accNo = document.getElementById("wdAccNo").value.trim();
  const amount = Number(document.getElementById("wdAmount").value);
  const mode = document.getElementById("wdType").value;

  if (!accNo || !amount || amount <= 0) {
    showToast("Enter valid account number and amount", "error");
    return;
  }

  const cust = customers.find(c => c.accountNumber === accNo);
  if (!cust) {
    showToast("Account not found", "error");
    return;
  }

  if (cust.balance < amount) {
    showToast("Insufficient balance", "error");
    return;
  }

  // Keep minimum balance 500
  if (cust.balance - amount < 500) {
    showToast("Minimum balance of ₹500 must be maintained", "error");
    return;
  }

  cust.balance -= amount;

  const txnId = generateTxnId("WDR");
  const { date, time, isoDate } = getCurrentDateTime();

  transactions.push({
    id: txnId,
    accountNumber: accNo,
    type: "Withdrawal",
    amount,
    balanceAfter: cust.balance,
    mode,
    date: isoDate,
    time,
    description: mode + " Withdrawal"
  });

  saveData();
  updateDashboard();

  document.getElementById("wdAccNo").value = "";
  document.getElementById("wdAmount").value = "";

  showToast(`₹${amount.toLocaleString("en-IN")} withdrawn. Txn ID: ${txnId}`);

  document.getElementById("receiptTxnId").value = txnId;
  showPage("receipt");
  showReceipt();
}

// ==================== MINI STATEMENT ====================
function showMiniStatement() {
  const accNo = document.getElementById("stmtAccNo").value.trim();
  const resultDiv = document.getElementById("statementResult");
  const printBtn = document.getElementById("printStmtBtn");

  if (!accNo) {
    showToast("Enter account number", "error");
    return;
  }

  const cust = customers.find(c => c.accountNumber === accNo);
  if (!cust) {
    showToast("Account not found", "error");
    return;
  }

  const custTxns = transactions
    .filter(t => t.accountNumber === accNo)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  let html = `
    <div class="bank-logo-print">
      <div class="logo-circle">BB</div>
      <div>
        <h3 style="margin:0;color:#1e40af;">BANKABLE BANK</h3>
        <p style="margin:0;font-size:12px;color:#64748b;">MINI STATEMENT</p>
      </div>
    </div>
    <div class="receipt-row"><span class="receipt-label">Account Holder</span><span class="receipt-value">${cust.name}</span></div>
    <div class="receipt-row"><span class="receipt-label">Account Number</span><span class="receipt-value">${cust.accountNumber}</span></div>
    <div class="receipt-row"><span class="receipt-label">Account Type</span><span class="receipt-value">${cust.accType || "Savings"}</span></div>
    <div class="receipt-row"><span class="receipt-label">Aadhaar</span><span class="receipt-value">${cust.aadhaar || "-"}</span></div>
    <div class="receipt-row"><span class="receipt-label">Branch</span><span class="receipt-value">${cust.branch}</span></div>
    <div class="receipt-row"><span class="receipt-label">Current Balance</span><span class="receipt-value">${formatCurrency(cust.balance)}</span></div>
    <br>
    <table style="width:100%;font-size:13px;border-collapse:collapse;">
      <thead>
        <tr style="background:#f1f5f9;">
          <th style="padding:8px;text-align:left;">Date</th>
          <th style="padding:8px;text-align:left;">Description</th>
          <th style="padding:8px;text-align:left;">Type</th>
          <th style="padding:8px;text-align:right;">Amount</th>
          <th style="padding:8px;text-align:right;">Balance</th>
        </tr>
      </thead>
      <tbody>
  `;

  if (custTxns.length === 0) {
    html += `<tr><td colspan="5" style="padding:12px;text-align:center;color:#94a3b8;">No transactions yet</td></tr>`;
  } else {
    custTxns.forEach(t => {
      const isCredit = t.type === "Deposit";
      html += `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${t.date}</td>
          <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${t.description}</td>
          <td style="padding:8px;border-bottom:1px solid #f1f5f9;color:${isCredit ? '#16a34a' : '#dc2626'}">${isCredit ? 'Credit' : 'Debit'}</td>
          <td style="padding:8px;border-bottom:1px solid #f1f5f9;text-align:right;">${formatCurrency(t.amount)}</td>
          <td style="padding:8px;border-bottom:1px solid #f1f5f9;text-align:right;">${formatCurrency(t.balanceAfter)}</td>
        </tr>
      `;
    });
  }

  html += `
      </tbody>
    </table>
    <div class="receipt-footer">
      Thank you for banking with us!<br>
      <strong>BANKABLE BANK</strong>
    </div>
  `;

  resultDiv.innerHTML = html;
  resultDiv.style.display = "block";
  resultDiv.classList.add("print-area");
  printBtn.style.display = "inline-block";
}

// ==================== RECEIPT ====================
function showReceipt() {
  const txnId = document.getElementById("receiptTxnId").value.trim();
  const resultDiv = document.getElementById("receiptResult");

  if (!txnId) {
    showToast("Enter Transaction ID", "error");
    return;
  }

  const txn = transactions.find(t => t.id === txnId);
  if (!txn) {
    showToast("Transaction not found", "error");
    return;
  }

  const cust = customers.find(c => c.accountNumber === txn.accountNumber);
  const name = cust ? cust.name : "Unknown";
  const branch = cust ? cust.branch : "Main Branch";
  const accType = cust ? (cust.accType || "Savings") : "Savings";
  const aadhaar = cust ? (cust.aadhaar || "-") : "-";

  let title = "RECEIPT";
  if (txn.type === "Deposit") title = "DEPOSIT RECEIPT";
  else if (txn.type === "Withdrawal") title = "WITHDRAWAL RECEIPT";

  const amountInWords = numberToWords(Math.floor(txn.amount)) + " Rupees Only";

  const html = `
    <div class="bank-logo-print">
      <div class="logo-circle">BB</div>
      <div>
        <h3 style="margin:0;color:#1e40af;">BANKABLE BANK</h3>
        <p style="margin:0;font-size:12px;color:#64748b;">${title}</p>
      </div>
      <div style="margin-left:auto;text-align:right;font-size:12px;color:#64748b;">
        Date : ${txn.date}<br>
        Time : ${txn.time}
      </div>
    </div>
    <div class="receipt-row"><span class="receipt-label">Account Holder</span><span class="receipt-value">${name}</span></div>
    <div class="receipt-row"><span class="receipt-label">Account Number</span><span class="receipt-value">${txn.accountNumber}</span></div>
    <div class="receipt-row"><span class="receipt-label">Account Type</span><span class="receipt-value">${accType}</span></div>
    <div class="receipt-row"><span class="receipt-label">Aadhaar</span><span class="receipt-value">${aadhaar}</span></div>
    <div class="receipt-row"><span class="receipt-label">Branch</span><span class="receipt-value">${branch}</span></div>
    <div class="receipt-row"><span class="receipt-label">${txn.type} Amount</span><span class="receipt-value">${formatCurrency(txn.amount)}</span></div>
    <div class="receipt-row"><span class="receipt-label">${txn.type} Type</span><span class="receipt-value">${txn.mode}</span></div>
    <div class="receipt-row"><span class="receipt-label">Transaction ID</span><span class="receipt-value">${txn.id}</span></div>
    <div class="receipt-row"><span class="receipt-label">Amount in Words</span><span class="receipt-value">${amountInWords}</span></div>
    <div class="receipt-signature">
      _______________________<br>
      Authorised Signatory
    </div>
    <div class="receipt-footer">
      Thank you for banking with us!<br>
      <strong style="color:#1e40af;">BANKABLE BANK</strong>
    </div>
  `;

  resultDiv.innerHTML = html;
  resultDiv.style.display = "block";
  resultDiv.classList.add("print-area");
  document.getElementById("printReceiptBtn").style.display = "inline-block";
}

// ==================== PRINT ====================
function printSection(elementId) {
  const printContent = document.getElementById(elementId);
  if (!printContent) return;

  const win = window.open("", "", "width=800,height=600");
  win.document.write(`
    <html>
      <head>
        <title>BANKABLE BANK - Print</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 30px; color: #1a202c; }
          .bank-logo-print { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
          .logo-circle { width: 50px; height: 50px; background: #1e40af; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 18px; }
          .receipt-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #e2e8f0; }
          .receipt-label { color: #64748b; }
          .receipt-value { font-weight: 600; }
          .receipt-footer { margin-top: 24px; text-align: center; color: #64748b; font-size: 13px; }
          .receipt-signature { margin-top: 30px; text-align: right; font-style: italic; color: #475569; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; }
          th, td { padding: 8px; text-align: left; border-bottom: 1px solid #e2e8f0; }
          th { background: #f1f5f9; }
        </style>
      </head>
      <body>
        ${printContent.innerHTML}
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
    win.close();
  }, 300);
}

// ==================== INIT ====================
loadData();

// Allow Enter key on login
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginPassword")?.addEventListener("keypress", e => {
    if (e.key === "Enter") handleLogin();
  });
});
