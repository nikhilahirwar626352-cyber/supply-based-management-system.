// 1. Sabse pehle cartData ko empty array rakhein
let cartData = [];

// Backend ka base URL (Check karein ki aapka server isi port par chal raha hai)
const API_URL = "http://localhost:5000/api/products";

// 2. Backend se data fetch karne ka function
async function fetchCartData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Network response was not ok");
        
        cartData = await response.json(); // Backend se data yahan aayega
        updateCartUI(); // UI update karein
    } catch (error) {
        console.error("Data laane mein error:", error);
        document.getElementById('cartItems').innerHTML = "<h2>Server se data nahi mil raha hai.</h2>";
    }
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    const totalAmounts = document.querySelectorAll('.total-amount');
    const totalCounts = document.querySelectorAll('.items-count');
    
    container.innerHTML = "";
    let total = 0;

    if (cartData.length === 0) {
        container.innerHTML = "<h2 style='padding:20px;'>Your Amazon Cart is empty.</h2>";
    }

    cartData.forEach((product, index) => {
        total += product.price;
        container.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" class="item-img" alt="product">
                <div class="item-details">
                    <h3>${product.title}</h3>
                    <p class="stock-text">In stock</p>
                    <div class="item-actions">
                        <span onclick="deleteItem('${product._id}', ${index})">Delete</span>
                        <span>Save for later</span>
                        <span>See more like this</span>
                    </div>
                </div>
                <div class="item-price">₹${product.price.toLocaleString('en-IN')}</div>
            </div>
        `;
    });

    totalAmounts.forEach(el => el.innerText = total.toLocaleString('en-IN'));
    totalCounts.forEach(el => el.innerText = cartData.length);
}

// 3. Delete function ko backend se connect karein
async function deleteItem(id, index) {
    try {
        // Backend ko delete request bhejein
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            // Agar backend se delete ho gaya, tabhi UI se hatayein
            cartData.splice(index, 1);
            updateCartUI();
        } else {
            alert("Item delete karne mein problem aayi.");
        }
    } catch (error) {
        console.error("Delete error:", error);
    }
}

// Initial Run: Page load hote hi backend se data mangwayein
fetchCartData();