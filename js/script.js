// ======================================
// TOTEBAE E-COMMERCE JAVASCRIPT
// CLEAN VERSION
// ======================================


// ===============================
// INIT ELEMENT
// ===============================

const searchInput = document.getElementById("searchInput");

const productCards = document.querySelectorAll(".product-card");

const filterButtons = document.querySelectorAll(
    ".filter-buttons button"
);


// CART

const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");

const cartSidebar = document.getElementById(
    "cartSidebar"
);

const cartItems = document.getElementById(
    "cartItems"
);

const cartCount = document.getElementById(
    "cartCount"
);

const cartTotal = document.getElementById(
    "cartTotal"
);


// WISHLIST

const wishlistBtn = document.getElementById(
    "wishlistBtn"
);

const wishlistCount = document.getElementById(
    "wishlistCount"
);

const wishlistItems = document.getElementById(
    "wishlistItems"
);


// TOAST

const toast = document.getElementById(
    "toast"
);


// ===============================
// LOCAL STORAGE DATA
// ===============================

let cart =
JSON.parse(localStorage.getItem("cart")) || [];


let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];


let orderHistory =
JSON.parse(localStorage.getItem("orderHistory")) || [];



// ===============================
// SEARCH PRODUCT
// ===============================

searchInput.addEventListener(
"keyup",
()=>{


let keyword =
searchInput.value.toLowerCase();



productCards.forEach(card=>{


let name =
card.querySelector("h3")
.textContent
.toLowerCase();



if(name.includes(keyword)){


card.style.display="block";


}else{


card.style.display="none";


}



});


});



// ===============================
// FILTER PRODUCT
// ===============================


filterButtons.forEach(button=>{


button.addEventListener(
"click",
()=>{


filterButtons.forEach(btn=>
btn.classList.remove("active")
);



button.classList.add(
"active"
);



let category =
button.dataset.filter;



productCards.forEach(card=>{


if(
category==="all" ||
card.dataset.category===category
){


card.style.display="block";


}else{


card.style.display="none";


}


});


});


});



// ===============================
// ADD CART PRODUCT
// ===============================


document
.querySelectorAll(".add-cart")
.forEach(button=>{


button.addEventListener(
"click",
()=>{


let card =
button.closest(
".product-card"
);



addToCart({

name:
card.querySelector("h3").textContent,


price:
card.querySelector("p").textContent,


image:
card.querySelector("img").src


});



showToast(
"🛒 Produk berhasil ditambahkan"
);



});


});



// ===============================
// CART FUNCTION
// ===============================


function addToCart(product){



let exist =
cart.find(
item=>item.name===product.name
);



if(exist){


exist.qty++;


}else{


cart.push({

...product,

qty:1

});


}



saveData();

updateCart();


}




function updateCart(){


cartItems.innerHTML="";


let total=0;



cart.forEach(
(item,index)=>{


let price =
Number(
item.price.replace(/[^\d]/g,"")
);



total +=
price * item.qty;



cartItems.innerHTML += `

<div class="cart-item">


<img src="${item.image}">


<div class="cart-info">

<h4>
${item.name}
</h4>


<p>
${item.price}
</p>


<div class="quantity">


<button onclick="decreaseQty(${index})">
-
</button>


<span>
${item.qty}
</span>


<button onclick="increaseQty(${index})">
+
</button>


</div>


</div>



<button 
class="delete-btn"
onclick="removeItem(${index})">

🗑

</button>


</div>

`;



});



cartCount.textContent =
cart.reduce(
(sum,item)=>
sum+item.qty,
0
);



cartTotal.textContent =
"Rp "+
total.toLocaleString(
"id-ID"
);



saveData();


}




function increaseQty(index){

cart[index].qty++;

updateCart();

}




function decreaseQty(index){


if(cart[index].qty>1){

cart[index].qty--;


}else{


cart.splice(index,1);


}


updateCart();


}



function removeItem(index){


cart.splice(index,1);


updateCart();


}



// ===============================
// OPEN CLOSE CART
// ===============================


cartBtn.onclick=()=>{

cartSidebar.classList.add(
"active"
);

};


closeCart.onclick=()=>{

cartSidebar.classList.remove(
"active"
);

};



// ===============================
// WISHLIST PRODUCT
// ===============================


document
.querySelectorAll(".wishlist-btn")
.forEach(button=>{


button.onclick=()=>{


let card =
button.closest(
".product-card"
);



let product={

name:
card.querySelector("h3").textContent,


price:
card.querySelector("p").textContent,


image:
card.querySelector("img").src


};



let exist =
wishlist.find(
item=>item.name===product.name
);



if(exist){


wishlist =
wishlist.filter(
item=>item.name!==product.name
);


button.textContent="🤍";


showToast(
"💔 Wishlist dihapus"
);



}else{


wishlist.push(product);


button.textContent="❤️";


showToast(
"❤️ Ditambahkan Wishlist"
);


}



saveData();

showWishlist();



};


});



function showWishlist(){


wishlistItems.innerHTML="";



if(wishlist.length===0){


wishlistItems.innerHTML=
`
<p class="empty-history">
Wishlist masih kosong.
</p>
`;



}else{


wishlist.forEach(
(item,index)=>{


wishlistItems.innerHTML += `

<div class="wishlist-card">


<img src="${item.image}">


<div class="wishlist-info">

<h3>
${item.name}
</h3>


<p>
${item.price}
</p>


</div>



<button 
class="move-cart"
onclick="moveToCart(${index})">

🛒

</button>


<button 
class="remove-wishlist"
onclick="removeWishlist(${index})">

❌

</button>


</div>

`;


});


}



wishlistCount.textContent =
wishlist.length;



}
// ===============================
// DETAIL PRODUCT MODAL
// ===============================


const detailModal =
document.getElementById("detailModal");


const modalImage =
document.getElementById("modalImage");


const modalTitle =
document.getElementById("modalTitle");


const modalPrice =
document.getElementById("modalPrice");


const modalDescription =
document.getElementById("modalDescription");


const modalAddCart =
document.getElementById("modalAddCart");


const modalWishlist =
document.getElementById("modalWishlist");


const closeModal =
document.querySelector(
"#detailModal .close-modal"
);



let selectedProduct = null;



document
.querySelectorAll(".detail-btn")
.forEach(button=>{


button.onclick=()=>{


let card =
button.closest(
".product-card"
);



selectedProduct={


name:
card.querySelector("h3").textContent,


price:
card.querySelector("p").textContent,


image:
card.querySelector("img").src



};



modalImage.src =
selectedProduct.image;


modalTitle.textContent =
selectedProduct.name;


modalPrice.textContent =
selectedProduct.price;



modalDescription.textContent =

"Totebag premium dengan desain aesthetic, bahan berkualitas, ringan, nyaman digunakan untuk kuliah, kerja, maupun aktivitas sehari-hari.";



detailModal.style.display =
"flex";



};



});



closeModal.onclick=()=>{

detailModal.style.display="none";

};



window.onclick=(e)=>{


if(e.target===detailModal){

detailModal.style.display="none";

}


};



// ===============================
// ADD CART FROM MODAL
// ===============================


modalAddCart.onclick=()=>{


if(!selectedProduct)
return;



addToCart(selectedProduct);



detailModal.style.display="none";



showToast(
"🛒 Berhasil masuk keranjang"
);


};



// ===============================
// ADD WISHLIST FROM MODAL
// ===============================


modalWishlist.onclick=()=>{


if(!selectedProduct)
return;



let exist =
wishlist.find(
item=>
item.name===selectedProduct.name
);



if(!exist){


wishlist.push(
selectedProduct
);


saveData();


showWishlist();


showToast(
"❤️ Ditambahkan Wishlist"
);



}else{


showToast(
"❤️ Sudah ada di Wishlist"
);


}



};




// ===============================
// CHECKOUT
// ===============================


const checkoutBtn =
document.getElementById(
"checkoutBtn"
);


const checkoutModal =
document.getElementById(
"checkoutModal"
);


const closeCheckout =
document.getElementById(
"closeCheckout"
);


const continuePayment =
document.getElementById(
"continuePayment"
);



const paymentModal =
document.getElementById(
"paymentModal"
);


const paymentContent =
document.getElementById(
"paymentContent"
);


const paymentMethod =
document.getElementById(
"paymentMethod"
);


const closePayment =
document.getElementById(
"closePayment"
);



checkoutBtn.onclick=()=>{


if(cart.length===0){


showToast(
"🛒 Keranjang masih kosong"
);


return;


}


checkoutModal.style.display=
"flex";



};



closeCheckout.onclick=()=>{


checkoutModal.style.display=
"none";


};





continuePayment.onclick=()=>{


if(paymentMethod.value===""){


showToast(
"Pilih metode pembayaran"
);


return;


}



checkoutModal.style.display=
"none";


paymentModal.style.display=
"flex";



let method =
paymentMethod.value;



if(method==="qris"){



paymentContent.innerHTML=`

<div class="payment-box">


<h3>
QRIS Payment
</h3>


<img src="images/qris.jpeg">


<p>
Scan QR untuk pembayaran
</p>



<button onclick="finishPayment()">

Saya Sudah Bayar

</button>



</div>


`;



}



else if(method==="transfer"){



paymentContent.innerHTML=`

<div class="payment-box">


<h3>
Transfer Bank
</h3>


<p>
Bank BCA
</p>


<p>
1234567890
</p>


<p>
a.n ToteBae Store
</p>


<button onclick="finishPayment()">

Saya Sudah Transfer

</button>


</div>


`;



}



else{


paymentContent.innerHTML=`

<div class="payment-box">


<h3>
COD
</h3>


<p>
Bayar ketika barang diterima
</p>


<button onclick="finishPayment()">

Konfirmasi Pesanan

</button>


</div>


`;



}


};



closePayment.onclick=()=>{


paymentModal.style.display=
"none";


};




// ===============================
// FINISH PAYMENT
// ===============================



const successModal =
document.getElementById(
"successModal"
);


const orderNumber =
document.getElementById(
"orderNumber"
);


const orderTotal =
document.getElementById(
"orderTotal"
);


const closeSuccess =
document.getElementById(
"closeSuccess"
);



function finishPayment(){


let total=0;



cart.forEach(item=>{


let price =
Number(
item.price.replace(/[^\d]/g,"")
);



total +=
price * item.qty;


});



let orderId =
"TB-" +
Date.now()
.toString()
.slice(-6);



orderNumber.textContent =
orderId;



orderTotal.textContent =
"Rp "+
total.toLocaleString(
"id-ID"
);




let order={


id:orderId,


date:
new Date()
.toLocaleString(
"id-ID"
),


total:
"Rp "+
total.toLocaleString(
"id-ID"
),


payment:
paymentMethod.value



};



orderHistory.push(order);



localStorage.setItem(
"orderHistory",
JSON.stringify(orderHistory)
);



showOrderHistory();



cart=[];



saveData();



updateCart();



paymentModal.style.display=
"none";



successModal.style.display=
"flex";


}




closeSuccess.onclick=()=>{


successModal.style.display=
"none";


};





// ===============================
// ORDER HISTORY
// ===============================


const historyList =
document.getElementById(
"historyList"
);



function showOrderHistory(){


historyList.innerHTML="";



if(orderHistory.length===0){


historyList.innerHTML=`

<p class="empty-history">
Belum ada pesanan.
</p>

`;

return;


}



orderHistory
.slice()
.reverse()
.forEach(order=>{


historyList.innerHTML += `

<div class="history-card">


<h3>
${order.id}
</h3>


<p>
Tanggal : ${order.date}
</p>


<p>
Total : ${order.total}
</p>


<p>
Pembayaran :
${order.payment}
</p>


</div>

`;


});



}



// ===============================
// REMOVE WISHLIST
// ===============================


function removeWishlist(index){


wishlist.splice(
index,
1
);


saveData();


showWishlist();


showToast(
"❌ Wishlist dihapus"
);


}




function moveToCart(index){


addToCart(
wishlist[index]
);



wishlist.splice(
index,
1
);



saveData();


showWishlist();



showToast(
"🛒 Dipindahkan ke keranjang"
);


}




// ===============================
// SAVE DATA
// ===============================


function saveData(){


localStorage.setItem(
"cart",
JSON.stringify(cart)
);



localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);



}



// ===============================
// TOAST
// ===============================


function showToast(message){


toast.textContent =
message;



toast.classList.add(
"show"
);



setTimeout(()=>{


toast.classList.remove(
"show"
);



},3000);



}




// ===============================
// LOADING SCREEN
// ===============================


window.addEventListener(
"load",
()=>{


const loader =
document.getElementById(
"loader"
);



setTimeout(()=>{


loader.style.opacity="0";



setTimeout(()=>{


loader.style.display="none";


},500);



},1200);



});




// ===============================
// HERO SLIDER
// ===============================


const slides =
document.querySelectorAll(
".slide"
);



let currentSlide=0;



function showSlide(index){


slides.forEach(
slide=>
slide.classList.remove(
"active"
)
);



slides[index]
.classList.add(
"active"
);



}



setInterval(()=>{


currentSlide++;



if(currentSlide>=slides.length){

currentSlide=0;

}



showSlide(
currentSlide
);



},5000);




// ===============================
// AOS ANIMATION
// ===============================


AOS.init({

duration:1000,

once:true

});




// ===============================
// INITIAL LOAD
// ===============================


updateCart();

showWishlist();

showOrderHistory();
paymentContent.innerHTML=`

<div class="payment-box">

<h3>QRIS ToteBae Store</h3>

<p>
Order ID:
<b>TB-${Date.now()}</b>
</p>

<img src="images/qris.png">

<p>
Scan QR menggunakan:
<br>
DANA • OVO • GoPay • ShopeePay
</p>


<button onclick="finishPayment()">
Konfirmasi Pembayaran
</button>

</div>

`;