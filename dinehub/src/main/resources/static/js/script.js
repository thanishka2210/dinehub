// ==========================================
// DINEHUB
// SCRIPT.JS
// PART 1
// ==========================================

// ---------- GLOBAL VARIABLES ----------

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let map;
let marker;
let rider;
let routeControl;

// ---------- RESTAURANT ----------

const RESTAURANT = {

    name: "DineHub Restaurant",

    lat: 17.3850,

    lng: 78.4867

};

// ---------- SHOW USER ----------

function showUser(){

    const greet = document.getElementById("userGreet");

    if(!greet){
        return;
    }

    const user = localStorage.getItem("userName");

    if(user){

        greet.innerHTML =

        `👋 Welcome, <b>${user}</b>
        &nbsp;&nbsp;
        <a href="#"
           onclick="logout()"
           style="
                color:red;
                font-weight:bold;
                text-decoration:none;
           ">
           Logout
        </a>`;

    }
    else{

        greet.innerHTML =

        `<a href="login.html">Login</a>`;

    }

}

// ---------- LOGOUT ----------

function logout(){

    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    alert("Logged Out Successfully");

    window.location.href="login.html";

}
// ---------- MESSAGE ----------

function showMsg(text,type){

    const msg = document.getElementById("msg");

    if(!msg){

        return;

    }

    msg.innerHTML = text;

    msg.className = type;

    msg.style.display = "block";

}

// ---------- SIGNUP ----------

async function doSignup(e){

    e.preventDefault();

    const data={

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        password:
        document.getElementById("password").value

    };

    const res = await fetch("/api/user/signup",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(data)

    });

    const result = await res.json();

    if(result.success){

        alert("Signup Successful");

        window.location.href="login.html";

    }

    else{

        alert(result.message);

    }

}

// ---------- LOGIN ----------

async function doLogin(e){

    e.preventDefault();

    const data={

        email:
        document.getElementById("email").value,

        password:
        document.getElementById("password").value

    };

    const res = await fetch("/api/user/login",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(data)

    });

    const result = await res.json();

    if(result.success){

        localStorage.setItem(

            "userName",

            result.name

        );

        localStorage.setItem(

            "userEmail",

            result.email

        );

        alert("Login Successful");

        window.location.href="index.html";

    }

    else{

        alert(result.message);

    }

}

// ---------- RESERVATION ----------

async function doReservation(e){

    e.preventDefault();

    const reservation={

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        phone:
        document.getElementById("phone").value,

        date:
        document.getElementById("date").value,

        time:
        document.getElementById("time").value,

        guests:
        parseInt(
            document.getElementById("guests").value
        )

    };

    const res = await fetch("/api/reservation/book",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(reservation)

    });

    const result = await res.json();

    if(result.success){

        alert(
            "Reservation Successful\nBooking ID : "
            + result.id
        );

        document
        .getElementById("reservationForm")
        .reset();

    }

    else{

        alert("Reservation Failed");

    }

}
// ==========================================
// PART 2
// CART SYSTEM
// ==========================================

// ---------- ADD TO CART ----------

function addToCart(name, price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.name === name);

    if(existing){

        existing.qty++;

    }else{

        cart.push({

            name: name,
            price: price,
            qty: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert(name + " Added To Cart Successfully!");

}


// ---------- LOAD CART ----------

function loadCart(){

    const list =
    document.getElementById("cartList");

    const totalBox =
    document.getElementById("totalBox");

    if(!list){

        return;

    }

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    list.innerHTML = "";

    if(cart.length===0){

        list.innerHTML =

        "<h2 style='text-align:center'>🛒 Your Cart is Empty</h2>";

        if(totalBox){

            totalBox.innerHTML="";

        }

        return;

    }

    let total = 0;

    cart.forEach((item,index)=>{

        let itemTotal =
        item.price * item.qty;

        total += itemTotal;

        list.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>

                ₹${item.price}

                ×

                ${item.qty}

                </p>

            </div>

            <div>

                <h3>

                ₹${itemTotal}

                </h3>

                <button
                onclick="removeItem(${index})">

                Remove

                </button>

            </div>

        </div>

        `;

    });

    if(totalBox){

        totalBox.innerHTML =

        "<h2>Total : ₹" + total + "</h2>";

    }

}


// ---------- REMOVE ITEM ----------

function removeItem(index){

    let cart =

    JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    loadCart();

}


// ---------- CLEAR CART ----------

function clearCart(){

    localStorage.removeItem("cart");

    loadCart();

}


// ---------- CHECKOUT ----------

function goCheckout(){

    let cart =

    JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length===0){

        alert("Cart is Empty!");

        return;

    }

    window.location.href="checkout.html";

}


// ---------- BILL ----------

function loadBill(){

    const foodTotal =
    document.getElementById("foodTotal");

    const grandTotal =
    document.getElementById("grandTotal");

    if(!foodTotal || !grandTotal){

        return;

    }

    let cart =

    JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item=>{

        total += item.price * item.qty;

    });

    foodTotal.innerHTML =

    "₹" + total;

    let grand =

    total + 50 + 30;

    grandTotal.innerHTML =

    "₹" + grand;

    localStorage.setItem(

        "grandTotal",

        grand

    );

}
// ==========================================
// PART 3
// CHECKOUT + MAP
// ==========================================

// ---------- LOAD MAP ----------

function loadMap() {

    const mapDiv = document.getElementById("map");

    if (!mapDiv) return;

    map = L.map("map").setView([17.3850, 78.4867], 12);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap"
        }
    ).addTo(map);

    // Restaurant Marker
    L.marker([17.3850, 78.4867])
        .addTo(map)
        .bindPopup("🍽 DineHub Restaurant")
        .openPopup();

    map.on("click", function (e) {

        if (marker) {

            map.removeLayer(marker);

        }

        marker = L.marker(e.latlng)
            .addTo(map)
            .bindPopup("🏠 Delivery Location")
            .openPopup();

        localStorage.setItem("deliveryLat", e.latlng.lat);
        localStorage.setItem("deliveryLng", e.latlng.lng);

        const location = document.getElementById("selectedLocation");

        if (location) {

            location.innerHTML =
                "Selected Location : " +
                e.latlng.lat.toFixed(5) +
                ", " +
                e.latlng.lng.toFixed(5);

        }

    });

}

// ---------- CONFIRM ORDER ----------

function confirmOrder() {

    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    const address =
        document.getElementById("address").value;

    const city =
        document.getElementById("city").value;

    const pincode =
        document.getElementById("pincode").value;

    const payment =
        document.querySelector(
            'input[name="pay"]:checked'
        ).value;

    if (

        name == "" ||

        phone == "" ||

        address == "" ||

        city == "" ||

        pincode == ""

    ) {

        alert("Please Fill All Details");

        return;

    }

    if (

        !localStorage.getItem("deliveryLat") ||

        !localStorage.getItem("deliveryLng")

    ) {

        alert("Please Select Delivery Location");

        return;

    }

    localStorage.setItem("customerName", name);
    localStorage.setItem("customerPhone", phone);
    localStorage.setItem("customerAddress", address);
    localStorage.setItem("customerCity", city);
    localStorage.setItem("customerPincode", pincode);
    localStorage.setItem("paymentMethod", payment);

    let orderId =
        "DH" +
        Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("orderId", orderId);

    alert("🎉 Order Placed Successfully!");

    window.location.href = "order.html";

}
// ==========================================
// PART 4
// ORDER DETAILS + FEEDBACK
// ==========================================

// ---------- LOAD ORDER ----------

function loadOrder() {

    if (!document.getElementById("customer")) {

        return;

    }

    document.getElementById("orderId").innerHTML =
        localStorage.getItem("orderId");

    document.getElementById("customer").innerHTML =
        localStorage.getItem("customerName");

    document.getElementById("phone").innerHTML =
        localStorage.getItem("customerPhone");

    document.getElementById("address").innerHTML =

        localStorage.getItem("customerAddress") +

        ", " +

        localStorage.getItem("customerCity") +

        " - " +

        localStorage.getItem("customerPincode");

    document.getElementById("payment").innerHTML =
        localStorage.getItem("paymentMethod");

    document.getElementById("total").innerHTML =
        "₹" + localStorage.getItem("grandTotal");

}


// ---------- FEEDBACK ----------

async function submitFeedback(e){

    e.preventDefault();

    const feedback = {

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        rating:
        parseInt(
        document.getElementById("rating").value
        ),

        message:
        document.getElementById("message").value

    };

    const res = await fetch(

        "/api/feedback/save",

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(feedback)

        }

    );

    const result = await res.json();

    if(result.success){

        alert("✅ Feedback Submitted Successfully");

        document
        .getElementById("feedbackForm")
        .reset();

    }

    else{

        alert("❌ Feedback Submission Failed");

    }

}


// ---------- ORDER SUMMARY ----------

function showOrderSummary(){

    const bill =

    document.getElementById("billSummary");

    if(!bill){

        return;

    }

    let cart =

    JSON.parse(localStorage.getItem("cart")) || [];

    let html="";

    let total=0;

    cart.forEach(item=>{

        total += item.price * item.qty;

        html += `

        <div class="bill-item">

            <span>

            ${item.name}

            ×

            ${item.qty}

            </span>

            <span>

            ₹${item.price * item.qty}

            </span>

        </div>

        `;

    });

    html +=

    "<hr>";

    html +=

    "<h3>Total Food : ₹"+total+"</h3>";

    html +=

    "<h3>Delivery : ₹50</h3>";

    html +=

    "<h3>GST : ₹30</h3>";

    html +=

    "<h2>Grand Total : ₹"+(total+80)+"</h2>";

    bill.innerHTML = html;

}
// ==========================================
// PART 5
// LIVE TRACKING
// ==========================================
// ==========================================
// PART 5
// SIMPLE MAP
// ==========================================

function loadTrackingMap() {

    const mapDiv = document.getElementById("trackingMap");

    if (!mapDiv) return;

    const customerLat = Number(localStorage.getItem("deliveryLat"));
    const customerLng = Number(localStorage.getItem("deliveryLng"));

    if (!customerLat || !customerLng) return;

    const map = L.map("trackingMap");

    map.setView([customerLat, customerLng], 13);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap"
        }
    ).addTo(map);

    const restaurant = L.latLng(
        RESTAURANT.lat,
        RESTAURANT.lng
    );

    const customer = L.latLng(
        customerLat,
        customerLng
    );

    L.marker(restaurant)
        .addTo(map)
        .bindPopup("🍽 Restaurant");

    L.marker(customer)
        .addTo(map)
        .bindPopup("🏠 Delivery Location");

    L.polyline(
        [
            restaurant,
            customer
        ],
        {
            color: "blue",
            weight: 5
        }
    ).addTo(map);

    map.fitBounds([
        restaurant,
        customer
    ]);

    const distance =
        restaurant.distanceTo(customer) / 1000;

    document.getElementById("distance").innerHTML =
        distance.toFixed(2) + " KM";

    const eta =
        Math.ceil(distance * 3);

    document.getElementById("eta").innerHTML =
        eta + " Min";

		// Order Status Animation

		const stages = [
		    "Preparing",
		    "Packing",
		    "Picked Up",
		    "On The Way",
		    "Near Location",
		    "Delivered"
		];

		let progress = 0;
		let stage = 0;

		const bar = document.getElementById("progressBar");
		const status = document.getElementById("status");

		status.innerHTML = stages[0];

		const interval = setInterval(function () {

		    progress += 20;

		    if (bar) {
		        bar.style.width = progress + "%";
		        bar.innerHTML = progress + "%";
		    }

		    stage++;

		    if (stage < stages.length) {
		        status.innerHTML = stages[stage];
		    }

		    if (progress >= 100) {

		        clearInterval(interval);

		        status.innerHTML = "Delivered";

		        Swal.fire({
		            icon: "success",
		            title: "Order Delivered",
		            text: "Thank you for ordering from DineHub!"
		        });

		    }

		}, 3000);
}

// ==========================================
// PART 6
// WINDOW ONLOAD
// ==========================================

window.onload = function () {

    showUser();

    loadCart();

    loadBill();

    loadMap();

    loadOrder();

    showOrderSummary();

    loadTrackingMap();

};
// ==========================================
// PART 7
// ADMIN + FINAL FEATURES
// ==========================================

// ---------- ADMIN LOGIN ----------

function adminLogin() {

    const username =
    document.getElementById("adminUser");

    const password =
    document.getElementById("adminPass");

    if(!username || !password){

        return;

    }

    if(

        username.value==="admin"

        &&

        password.value==="admin123"

    ){

        localStorage.setItem(

            "admin",

            "true"

        );

        alert("Admin Login Successful");

        window.location.href="admin.html";

    }

    else{

        alert("Invalid Admin Credentials");

    }

}


// ---------- ADMIN LOGOUT ----------

function adminLogout(){

    localStorage.removeItem("admin");

    window.location.href="index.html";

}


// ---------- CHECK ADMIN ----------

function checkAdmin(){

    if(

        document.getElementById("adminPanel")

    ){

        if(

            localStorage.getItem("admin")!="true"

        ){

            window.location.href="index.html";

        }

    }

}


// ---------- SHOW DASHBOARD ----------

function loadDashboard(){

    const totalOrders =
    document.getElementById("totalOrders");

    const totalRevenue =
    document.getElementById("totalRevenue");

    const totalUsers =
    document.getElementById("totalUsers");

    if(!totalOrders){

        return;

    }

    let cart =

    JSON.parse(localStorage.getItem("cart")) || [];

    let revenue =

    Number(

        localStorage.getItem("grandTotal")

    ) || 0;

    totalOrders.innerHTML =

    "1";

    totalRevenue.innerHTML =

    "₹" + revenue;

    totalUsers.innerHTML =

    localStorage.getItem("userName")

    ? "1"

    : "0";

}


// ---------- RESET PROJECT ----------

function resetProject(){

    if(

        confirm("Clear Complete Project Data?")

    ){

        localStorage.clear();

        alert("Project Reset Successful");

        location.reload();

    }

}
