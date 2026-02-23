let employees = JSON.parse(localStorage.getItem("employees")) || [];

const form = document.getElementById("employeeForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    addEmployee();
});

function validate(name, email, department, skills) {

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("deptError").innerText = "";
    document.getElementById("skillError").innerText = "";

    if (name.length < 3) {
        document.getElementById("nameError").innerText = "Minimum 3 characters";
        valid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Invalid Email";
        valid = false;
    }

    if (department === "") {
        document.getElementById("deptError").innerText = "Select department";
        valid = false;
    }

    if (skills.length === 0) {
        document.getElementById("skillError").innerText = "Select at least one skill";
        valid = false;
    }

    return valid;
}

function addEmployee() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;

    let skillChecks = document.querySelectorAll(".skillBox input:checked");
    let skills = Array.from(skillChecks).map(s => s.value);

    let certified = document.getElementById("certified").checked;

    if (!validate(name, email, department, skills)) {
        return;
    }

    let emp = {
        id: Date.now(),
        name,
        email,
        department,
        skills,
        certified
    };

    employees.push(emp);

    localStorage.setItem("employees", JSON.stringify(employees));

    document.getElementById("success").innerText = "Employee Added Successfully";

    renderTable(employees);
    updateStats();

    form.reset();
}

function renderTable(data) {

    let table = document.getElementById("empTable");
    table.innerHTML = "";

    data.forEach(emp => {

        table.innerHTML += `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.skills.join(", ")}</td>
            <td>${emp.certified ? "Yes" : "No"}</td>
            <td>
                <button onclick="deleteEmployee(${emp.id})">Delete</button>
            </td>
        </tr>`;
    });
}

function deleteEmployee(id) {

    employees = employees.filter(e => e.id !== id);

    localStorage.setItem("employees", JSON.stringify(employees));

    renderTable(employees);
    updateStats();
}

function filterEmployees(type) {

    if (type === "All") {
        renderTable(employees);
    }

    else if (type === "Certified") {
        let f = employees.filter(e => e.certified);
        renderTable(f);
    }

    else {
        let f = employees.filter(e => e.department === type);
        renderTable(f);
    }
}

function updateStats() {

    document.getElementById("total").innerText = employees.length;

    let cert = employees.filter(e => e.certified).length;

    document.getElementById("cert").innerText = cert;
    document.getElementById("noncert").innerText = employees.length - cert;

    let allSkills = employees.flatMap(e => e.skills);

    if (allSkills.length === 0) {
        document.getElementById("common").innerText = "None";
        return;
    }

    let freq = allSkills.reduce((a, s) => {
        a[s] = (a[s] || 0) + 1;
        return a;
    }, {});

    let common = Object.keys(freq).reduce((x, y) =>
        freq[x] > freq[y] ? x : y
    );

    document.getElementById("common").innerText = common;
}

renderTable(employees);
updateStats();
