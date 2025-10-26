
let noInternet = document.querySelector('.noInternet');

window.onload = function () {
    if (window.navigator.onLine) {
        noInternet.style.display = 'none';
    } else {
        noInternet.style.display = 'block';
    }
};

window.addEventListener("online", () => noInternet.style.display = 'none');
window.addEventListener("offline", () => noInternet.style.display = 'block');

// ---------------------------------------------------------------------------------
let allProducts = document.querySelector(".products");
let products = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
    { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
    { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
    { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
    { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
    { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
    { id: 15, title: "Oppo Reno 8T", category: "phone", color: "gray", price: "12793", salePrice: "12445", imageURL: "images/phone3.jpg" },
    { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
    { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
    { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
    { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" },
];

// --------------------------------------------------
// 🛒 الكود الخاص بعربة التسوق (زي القديم)
let badge = document.querySelector(".badge");
let buyProudect = document.querySelector(".buyProudect");
let totalPrice = document.querySelector(".total .totalPrice");
let shoppingCartIcon = document.querySelector(".shoppingCart");
let cartsProudect = document.querySelector(".cartsProudect");
let total = localStorage.getItem("totalPrice") ? +(localStorage.getItem("totalPrice")) : 0;
let addItemStorage = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];


// لو فيه منتجات محفوظة
if (addItemStorage && addItemStorage.length > 0) {
    addItemStorage.map((item) => {
        drawBuyProudect(item);
        const addBtn = document.getElementById(`add-btn-${item.id}`);
        const removeBtn = document.getElementById(`remove-btn-${item.id}`);
        if (addBtn && removeBtn) {
            addBtn.style.display = "none";
            removeBtn.style.display = "inline-block";
        }
        total += +item.salePrice * +(localStorage.getItem(`quantity-${item.id}`) || 1);
    });
    totalPrice.innerHTML = total + " EGP";
    badge.style.display = "block";
    badge.innerHTML = addItemStorage.length;
} else {
    badge.style.display = "none";
}

// دالة رسم المنتج في السلة
function drawBuyProudect(item) {
    if (!document.getElementById(`buyProudectItem-${item.id}`)) {
        let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;
        buyProudect.innerHTML += `
            <div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
                <span class="col-6">${item.title}</span>
                <span class="col-2" id="quantity-${item.id}">${quantity}</span>
                <span class="text-danger mins col-2" onClick="mins(${item.id},${item.salePrice})">-</span>
                <span class="text-success pls col-2" onClick="pls(${item.id},${item.salePrice})">+</span>
            </div>`;
    }
}

shoppingCartIcon.addEventListener("click", openCart);
function openCart() {
    if (buyProudect.innerHTML != "") {
        cartsProudect.style.display = cartsProudect.style.display === "block" ? "none" : "block";
    }
}

// --------------------------------------------------
// ✅ الفيفوريت + البحث + pagination + عرض المنتجات
let currentPage = 1;
let itemsPerPage = 12;
let search = document.getElementById('search');
let searchOption = document.getElementById('searchOption');
let modeSearch = 'title';
let filteredProducts = [...products];

function drawData() {
    let startIndex = (currentPage - 1) * itemsPerPage;
    let endIndex = startIndex + itemsPerPage;
    let paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    let pro = paginatedProducts.map((item) => {
        let isFavorite = checkFavorite(item.id);
        let heartIconClass = isFavorite ? "fas" : "far";
        let heightImage = item.category === 'phone' ? '330px' :
            item.category === 'smart watch' ? '240px' : '200px';

        return `
        <div class="product-item col-lg-4 col-md-5 col-sm-6 col-12 mb-4 p-2">
            <div class="card border border-info pt-3">
                <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="${item.title}" style="width:80%; height:${heightImage};">
                <div class="product-itm-desc card-body pb-0 pl-4">
                    <p class="card-title">Product: ${item.title}</p>
                    <p class="card-text">Category: ${item.category}</p>
                    <p class="color">Color: ${item.color}</p>
                    <p class="card-price">Price: <span><del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                </div>
                <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
                    <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${item.id})" style="display:none;">Remove From Cart</button>
                    <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
                </div>
            </div>
        </div>
        `;
    });
    allProducts.innerHTML = pro.join('');
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    let paginationContainer = document.querySelector(".pagination");
    if (!paginationContainer) return;
    let paginationHTML = `
        <li class="page-item ${currentPage === 1 ? "disabled" : ""}">
            <a class="page-link" href="javascript:void(0);" onclick="previousPage()">Previous</a>
        </li>
    `;
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `
            <li class="page-item ${i === currentPage ? "active" : ""}">
                <a class="page-link" href="javascript:void(0);" onclick="changePage(${i})">${i}</a>
            </li>`;
    }
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
            <a class="page-link" href="javascript:void(0);" onclick="nextPage()">Next</a>
        </li>`;
    paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    drawData();
}
function nextPage() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        drawData();
    }
}
function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        drawData();
    }
}

// --------------------------------------------------
// البحث
searchOption.addEventListener('change', function () {
    let selectedValue = this.value;
    modeSearch = selectedValue === "searchCategory" ? "category" : "title";
    search.placeholder = `Search by ${modeSearch}`;
    search.focus();
    search.value = '';
    filteredProducts = [...products];
    currentPage = 1;
    drawData();
});
search.addEventListener("keyup", function (e) {
    let value = e.target.value.toLowerCase();
    filteredProducts = products.filter(item =>
        item[modeSearch].toLowerCase().includes(value)
    );
    currentPage = 1;
    drawData();
});

// --------------------------------------------------
// الفيفوريت
function checkFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    return favorites.includes(String(itemId));
}
function addFav(id) {
    if (localStorage.getItem("userName")) {
        let heartIcon = document.getElementById(`fav-${id}`);
        if (!heartIcon) return;
        if (heartIcon.classList.contains("far")) {
            heartIcon.classList.remove("far");
            heartIcon.classList.add("fas");
            addToFavorites(id);
        } else {
            heartIcon.classList.remove("fas");
            heartIcon.classList.add("far");
            removeFromFavorites(id);
        }
    } else {
        window.location = "login.html";
    }
}
function addToFavorites(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    itemId = String(itemId);
    if (!favorites.includes(itemId)) favorites.push(itemId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
function removeFromFavorites(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    itemId = String(itemId);
    let index = favorites.indexOf(itemId);
    if (index !== -1) favorites.splice(index, 1);
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// --------------------------------------------------
// دوال السلة + Add/Remove
function addTOCartEvent(id) {
    if (localStorage.getItem("userName")) {
        let choosenItem = products.find((item) => item.id === id);
        let itemIndex = addItemStorage.findIndex((item) => item.id === id);
        if (itemIndex === -1) {
            drawBuyProudect(choosenItem);
            addItemStorage.push(choosenItem);
            localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));
            let quantity = +(localStorage.getItem(`quantity-${choosenItem.id}`)) || 1;
            total += (+choosenItem.salePrice) * quantity;
            totalPrice.innerHTML = total + " EGP";
            localStorage.setItem("totalPrice", JSON.stringify(total));

document.getElementById(`add-btn-${id}`).style.display = "none";
            document.getElementById(`remove-btn-${id}`).style.display = "inline-block";
            badge.style.display = "block";
            badge.innerHTML = addItemStorage.length;
        }
    } else {
        window.location = "login.html";
    }
}
function removeFromCart(id) {
    let itemIndex = addItemStorage.findIndex((item) => item.id === id);
    if (itemIndex !== -1) {
        addItemStorage.splice(itemIndex, 1);
        localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));
        document.getElementById(`add-btn-${id}`).style.display = "inline-block";
        document.getElementById(`remove-btn-${id}`).style.display = "none";
        let buyProudectItem = document.getElementById(`buyProudectItem-${id}`);
        if (buyProudectItem) buyProudectItem.remove();
        total = addItemStorage.reduce((sum, item) => sum + +item.salePrice, 0);
        totalPrice.innerHTML = total + " EGP";
        localStorage.setItem("totalPrice", JSON.stringify(total));
        badge.innerHTML = addItemStorage.length;
        badge.style.display = addItemStorage.length ? "block" : "none";
    }
}
function pls(id, salePrice) {
    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = +(quantityElement.innerHTML);
    quantity++;
    quantityElement.innerHTML = quantity;
    localStorage.setItem(`quantity-${id}`, quantity);
    total += (+salePrice);
    totalPrice.innerHTML = total + " EGP";
    localStorage.setItem("totalPrice", JSON.stringify(total));
}
function mins(id, salePrice) {
    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = +(quantityElement.innerHTML);
    if (quantity > 1) {
        quantity--;
        quantityElement.innerHTML = quantity;
        localStorage.setItem(`quantity-${id}`, quantity);
        total -= (+salePrice);
        totalPrice.innerHTML = total + " EGP";
        localStorage.setItem("totalPrice", JSON.stringify(total));
    } else {
        removeFromCart(id);
    }
}

// --------------------------------------------------
drawData();