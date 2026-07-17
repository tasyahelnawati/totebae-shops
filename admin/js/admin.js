// =======================
// LOGIN ADMIN
// =======================

function loginAdmin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {

        localStorage.setItem("adminLogin", "true");
        window.location.href = "dashboard.html";

    } else {

        alert("Username atau Password salah!");

    }

}

// =======================
// LOGOUT
// =======================

function logoutAdmin() {

    localStorage.removeItem("adminLogin");
    window.location.href = "login.html";

}

// =======================
// CEK LOGIN
// =======================

if (
    localStorage.getItem("adminLogin") !== "true" &&
    location.pathname.includes("dashboard.html")
) {
    window.location.href = "login.html";
}

// =======================
// DASHBOARD
// =======================

function loadDashboard() {

    let products = 8;

    let orders =
        JSON.parse(localStorage.getItem("orderHistory")) || [];

    let customers =
        JSON.parse(localStorage.getItem("customers")) || [];

    document.getElementById("totalProduk").textContent = products;

    document.getElementById("totalPesanan").textContent = orders.length;

    document.getElementById("totalCustomer").textContent = customers.length;

    let total = 0;

    orders.forEach(order => {

        total += Number(order.total.replace(/[^\d]/g, ""));

    });

    document.getElementById("totalPendapatan").textContent =
        "Rp " + total.toLocaleString("id-ID");

}

if (document.getElementById("totalProduk")) {
    loadDashboard();
}
function loadRecentOrders(){

let orders=
JSON.parse(localStorage.getItem("orderHistory"))||[];

let tbody=document.getElementById("recentOrders");

if(!tbody) return;

tbody.innerHTML="";

orders.slice().reverse().forEach(order=>{

tbody.innerHTML+=`
<tr>
<td>${order.id}</td>
<td>${order.total}</td>
<td>${order.payment}</td>
</tr>
`;

});

}

loadRecentOrders();