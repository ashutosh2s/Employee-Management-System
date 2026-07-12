const defaultEmployees = [
    { id: "EMP-1082", name: "Aarav Sharma", email: "aarav.sharma1995@gmail.com", dept: "Engineering", position: "Technical Lead", salary: 125000 },
    { id: "EMP-4921", name: "Priya Patel", email: "priya.patel1998@gmail.com", dept: "HR", position: "HR Specialist", salary: 65000 },
    { id: "EMP-8832", name: "Amit Verma", email: "amit.verma1994@gmail.com", dept: "Engineering", position: "Senior DevOps Engineer", salary: 115000 },
    { id: "EMP-2309", name: "Anjali Nair", email: "anjali.nair1997@gmail.com", dept: "Finance", position: "Financial Analyst", salary: 75000 },
    { id: "EMP-5412", name: "Rohan Gupta", email: "rohan.gupta1993@gmail.com", dept: "Marketing", position: "Marketing Manager", salary: 85000 },
    { id: "EMP-7623", name: "Sneha Reddy", email: "sneha.reddy1996@gmail.com", dept: "Design", position: "Senior UI/UX Designer", salary: 95000 },
    { id: "EMP-9910", name: "Vikram Singh", email: "vikram.singh1992@gmail.com", dept: "Operations", position: "Operations Executive", salary: 60000 },
    { id: "EMP-3341", name: "Divya Joshi", email: "divya.joshi1999@gmail.com", dept: "Sales", position: "Account Manager", salary: 70000 },
    { id: "EMP-8219", name: "Sandeep Kumar", email: "sandeep.kumar1991@gmail.com", dept: "Engineering", position: "QA Architect", salary: 105000 },
    { id: "EMP-4102", name: "Pooja Mehta", email: "pooja.mehta1995@gmail.com", dept: "Finance", position: "Lead Accountant", salary: 90000 },
    { id: "EMP-1598", name: "Rajesh Iyer", email: "rajesh.iyer1990@gmail.com", dept: "Operations", position: "Logistics Manager", salary: 80000 },
    { id: "EMP-6671", name: "Kavita Rao", email: "kavita.rao1996@gmail.com", dept: "Marketing", position: "SEO Analyst", salary: 55000 }
];

let employees = [];
let currentPage = 1;
let pageSize = 10;
let editingId = null;

const themeToggleBtn = document.getElementById("themeToggleBtn");
const statTotalEmployees = document.getElementById("statTotalEmployees");
const statTotalDepts = document.getElementById("statTotalDepts");
const statAvgSalary = document.getElementById("statAvgSalary");

const employeeForm = document.getElementById("employeeForm");
const employeeIdInput = document.getElementById("employeeId");
const employeeName = document.getElementById("employeeName");
const employeeEmail = document.getElementById("employeeEmail");
const employeeDept = document.getElementById("employeeDept");
const employeePosition = document.getElementById("employeePosition");
const employeeSalary = document.getElementById("employeeSalary");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const searchInput = document.getElementById("searchInput");
const filterDept = document.getElementById("filterDept");
const sortSelect = document.getElementById("sortSelect");

const exportCsvBtn = document.getElementById("exportCsvBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importBtn = document.getElementById("importBtn");
const importFileInput = document.getElementById("importFileInput");

const employeeTableBody = document.getElementById("employeeTableBody");
const noRecords = document.getElementById("noRecords");

const pageSizeSelect = document.getElementById("pageSizeSelect");
const paginationInfo = document.getElementById("paginationInfo");
const paginationControls = document.getElementById("paginationControls");

function init() {
    loadTheme();
    loadEmployees();
    calculateStats();
    render();
    setupEventListeners();
}

function loadTheme() {
    const savedTheme = localStorage.getItem("staffflow-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("staffflow-theme", newTheme);
});

function loadEmployees() {
    const savedData = localStorage.getItem("staffflow-employees-v3");
    if (savedData) {
        try {
            employees = JSON.parse(savedData);
        } catch (e) {
            employees = [...defaultEmployees];
            saveEmployees();
        }
    } else {
        employees = [...defaultEmployees];
        saveEmployees();
    }
}

function saveEmployees() {
    localStorage.setItem("staffflow-employees-v3", JSON.stringify(employees));
}

function calculateStats() {
    const total = employees.length;
    statTotalEmployees.textContent = total;

    const depts = new Set(employees.map(emp => emp.dept));
    statTotalDepts.textContent = depts.size;

    const avg = total > 0 ? employees.reduce((sum, emp) => sum + Number(emp.salary), 0) / total : 0;
    statAvgSalary.textContent = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(avg);
}

function getFilteredAndSortedEmployees() {
    const query = searchInput.value.toLowerCase().trim();
    const deptFilter = filterDept.value;
    const sortBy = sortSelect.value;

    let result = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(query) ||
                              emp.position.toLowerCase().includes(query) ||
                              emp.email.toLowerCase().includes(query) ||
                              emp.id.toLowerCase().includes(query);
        const matchesDept = deptFilter === "ALL" || emp.dept === deptFilter;
        return matchesSearch && matchesDept;
    });

    if (sortBy === "name-asc") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
        result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "salary-asc") {
        result.sort((a, b) => a.salary - b.salary);
    } else if (sortBy === "salary-desc") {
        result.sort((a, b) => b.salary - a.salary);
    }

    return result;
}

function render() {
    const filteredEmployees = getFilteredAndSortedEmployees();
    const totalRecords = filteredEmployees.length;

    if (totalRecords === 0) {
        employeeTableBody.innerHTML = "";
        noRecords.style.display = "flex";
        paginationInfo.textContent = "Showing 0 to 0 of 0 entries";
        paginationControls.innerHTML = "";
        return;
    }

    noRecords.style.display = "none";
    const totalPages = Math.ceil(totalRecords / pageSize);
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }
    if (currentPage < 1) {
        currentPage = 1;
    }

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalRecords);
    const paginatedItems = filteredEmployees.slice(startIndex, endIndex);

    employeeTableBody.innerHTML = paginatedItems.map(emp => `
        <tr id="row-${emp.id}">
            <td data-label="ID" style="font-weight: 700; font-size: 0.8rem; color: var(--primary);">${emp.id}</td>
            <td data-label="Name" style="font-weight: 600;">${escapeHtml(emp.name)}</td>
            <td data-label="Email">${escapeHtml(emp.email)}</td>
            <td data-label="Department"><span class="badge badge-${emp.dept.toLowerCase()}">${emp.dept}</span></td>
            <td data-label="Position">${escapeHtml(emp.position)}</td>
            <td data-label="Salary" style="font-weight: 600;">${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(emp.salary)}</td>
            <td data-label="Actions" class="actions-td">
                <div class="actions-cell">
                    <button onclick="editEmployee('${emp.id}')" class="btn-action btn-action-edit" title="Edit Employee">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button onclick="deleteEmployee('${emp.id}')" class="btn-action btn-action-delete" title="Delete Employee">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join("");

    paginationInfo.textContent = `Showing ${startIndex + 1} to ${endIndex} of ${totalRecords} entries`;
    renderPaginationControls(totalPages);
}

function renderPaginationControls(totalPages) {
    let html = "";
    
    html += `<button class="page-link ${currentPage === 1 ? "disabled" : ""}" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""}>&laquo;</button>`;
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `<button class="page-link ${currentPage === i ? "active" : ""}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<span style="padding: 0.4rem 0.5rem; color: var(--text-secondary);">...</span>`;
        }
    }
    
    html += `<button class="page-link ${currentPage === totalPages ? "disabled" : ""}" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""}>&raquo;</button>`;
    
    paginationControls.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    render();
}

function setupEventListeners() {
    searchInput.addEventListener("input", () => {
        currentPage = 1;
        render();
    });

    filterDept.addEventListener("change", () => {
        currentPage = 1;
        render();
    });

    sortSelect.addEventListener("change", () => {
        render();
    });

    pageSizeSelect.addEventListener("change", (e) => {
        pageSize = parseInt(e.target.value);
        currentPage = 1;
        render();
    });

    employeeForm.addEventListener("submit", handleFormSubmit);
    employeeForm.addEventListener("reset", resetFormValidation);
    cancelEditBtn.addEventListener("click", exitEditMode);

    exportCsvBtn.addEventListener("click", exportCSV);
    exportJsonBtn.addEventListener("click", exportJSON);
    
    importBtn.addEventListener("click", () => {
        importFileInput.click();
    });

    importFileInput.addEventListener("change", handleImportJSON);

    const inputs = [employeeName, employeeEmail, employeeDept, employeePosition, employeeSalary];
    inputs.forEach(input => {
        input.addEventListener("input", () => {
            if (input.classList.contains("invalid") && validateInput(input)) {
                input.classList.remove("invalid");
            }
        });
        if (input.tagName === "SELECT") {
            input.addEventListener("change", () => {
                if (input.classList.contains("invalid") && validateInput(input)) {
                    input.classList.remove("invalid");
                }
            });
        }
    });
}

function validateInput(input) {
    if (input.id === "employeeName") {
        return input.value.trim() !== "";
    }
    if (input.id === "employeeEmail") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(input.value.trim());
    }
    if (input.id === "employeeDept") {
        return input.value !== "";
    }
    if (input.id === "employeePosition") {
        return input.value.trim() !== "";
    }
    if (input.id === "employeeSalary") {
        const val = parseFloat(input.value);
        return !isNaN(val) && val >= 0 && input.value.trim() !== "";
    }
    return true;
}

function validateForm() {
    let isValid = true;
    const inputs = [employeeName, employeeEmail, employeeDept, employeePosition, employeeSalary];
    
    inputs.forEach(input => {
        if (!validateInput(input)) {
            input.classList.add("invalid");
            isValid = false;
        } else {
            input.classList.remove("invalid");
        }
    });
    
    return isValid;
}

function resetFormValidation() {
    const inputs = [employeeName, employeeEmail, employeeDept, employeePosition, employeeSalary];
    inputs.forEach(input => {
        input.classList.remove("invalid");
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }

    const name = employeeName.value.trim();
    const email = employeeEmail.value.trim();
    const dept = employeeDept.value;
    const position = employeePosition.value.trim();
    const salary = parseFloat(employeeSalary.value);

    if (editingId) {
        const idx = employees.findIndex(emp => emp.id === editingId);
        if (idx !== -1) {
            employees[idx] = { id: editingId, name, email, dept, position, salary };
            saveEmployees();
            calculateStats();
            exitEditMode();
            render();
        }
    } else {
        const newId = "EMP-" + Math.floor(1000 + Math.random() * 9000);
        const newEmp = { id: newId, name, email, dept, position, salary };
        employees.push(newEmp);
        saveEmployees();
        calculateStats();
        employeeForm.reset();
        resetFormValidation();
        render();
    }
}

window.editEmployee = function(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    resetFormValidation();
    editingId = id;
    employeeIdInput.value = emp.id;
    employeeName.value = emp.name;
    employeeEmail.value = emp.email;
    employeeDept.value = emp.dept;
    employeePosition.value = emp.position;
    employeeSalary.value = emp.salary;

    formTitle.textContent = "Edit Employee";
    submitBtn.querySelector("span").textContent = "Update Details";
    submitBtn.classList.remove("btn-primary");
    submitBtn.classList.add("btn-accent");
    cancelEditBtn.style.display = "inline-flex";

    window.scrollTo({ top: employeeForm.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
};

function exitEditMode() {
    editingId = null;
    employeeForm.reset();
    resetFormValidation();
    formTitle.textContent = "Register Employee";
    submitBtn.querySelector("span").textContent = "Register Employee";
    submitBtn.classList.remove("btn-accent");
    submitBtn.classList.add("btn-primary");
    cancelEditBtn.style.display = "none";
}

window.deleteEmployee = function(id) {
    const confirmed = confirm("Are you sure you want to delete this employee record?");
    if (!confirmed) return;

    if (editingId === id) {
        exitEditMode();
    }

    employees = employees.filter(emp => emp.id !== id);
    saveEmployees();
    calculateStats();
    render();
};

function exportCSV() {
    if (employees.length === 0) {
        alert("No employee records to export");
        return;
    }

    const headers = ["Employee ID", "Name", "Email", "Department", "Position", "Salary"];
    const rows = employees.map(emp => [
        emp.id,
        `"${emp.name.replace(/"/g, '""')}"`,
        emp.email,
        emp.dept,
        `"${emp.position.replace(/"/g, '""')}"`,
        emp.salary
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
        + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `employee_directory_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportJSON() {
    if (employees.length === 0) {
        alert("No employee records to export");
        return;
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(employees, null, 2));
    const link = document.createElement("a");
    link.setAttribute("href", dataStr);
    link.setAttribute("download", `employee_directory_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function handleImportJSON(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const imported = JSON.parse(evt.target.result);
            if (!Array.isArray(imported)) {
                alert("Invalid format: File should contain a list of employees");
                return;
            }

            const validDepts = ["HR", "Engineering", "Marketing", "Sales", "Finance", "Design", "Operations"];
            const isValid = imported.every(emp => {
                return emp.hasOwnProperty("id") &&
                       emp.hasOwnProperty("name") &&
                       emp.hasOwnProperty("email") &&
                       emp.hasOwnProperty("dept") &&
                       emp.hasOwnProperty("position") &&
                       emp.hasOwnProperty("salary") &&
                       validDepts.includes(emp.dept) &&
                       !isNaN(parseFloat(emp.salary));
            });

            if (!isValid) {
                alert("Invalid schema or invalid departments in uploaded file");
                return;
            }

            const confirmed = confirm(`Found ${imported.length} employee records. Import and overwrite current records?`);
            if (!confirmed) return;

            employees = imported;
            saveEmployees();
            calculateStats();
            currentPage = 1;
            render();
            importFileInput.value = "";
            alert("Data successfully imported");
        } catch (err) {
            alert("Error parsing JSON file: " + err.message);
        }
    };
    reader.readAsText(file);
}

function escapeHtml(str) {
    if (typeof str !== "string") return str;
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", init);
