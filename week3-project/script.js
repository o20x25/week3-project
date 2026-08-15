const customer = {
    name: "Omar Ahmed",
    age: 20
};

const products = [
    { 
        name: "Espresso", 
        price: 60, 
        category: "Hot", 
        popular: false,
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400"
    },
    { 
        name: "Cappuccino", 
        price: 85, 
        category: "Hot", 
        popular: true,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400"
    },
    { 
        name: "Iced Latte", 
        price: 95, 
        category: "Cold", 
        popular: true,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400"
    },
    { 
        name: "Caramel Frappe", 
        price: 110, 
        category: "Cold", 
        popular: false,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"
    }
];

let selectedCoffee = null;

function displayProducts() {
    const container = document.getElementById("products-container");
    container.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        const prod = products[i];

        const card = document.createElement("div");
        card.className = "card";

        let popularTag = prod.popular ? `<span class="popular-badge">Popular</span>` : "";

        card.innerHTML = `
            ${popularTag}
            <img src="${prod.image}" alt="${prod.name}" class="card-img">
            <h3>${prod.name}</h3>
            <p>Category: ${prod.category}</p>
            <p class="price">${prod.price} EGP</p>
            <button class="btn" onclick="selectCoffee(${i})">Choose Coffee</button>
        `;

        container.appendChild(card);
    }
}

function selectCoffee(index) {
    selectedCoffee = products[index];
    
    document.getElementById("display-coffee").innerText = selectedCoffee.name;
    document.getElementById("display-category").innerText = selectedCoffee.category;
    document.getElementById("display-price").innerText = selectedCoffee.price + " EGP";
    
    document.getElementById("order-summary").style.display = "none";
    document.getElementById("prep-log").innerHTML = "";
}

function getSizePrice(size) {
    let extraPrice = 0;
    switch (size) {
        case "Small":
            extraPrice = 0;
            break;
        case "Medium":
            extraPrice = 15;
            break;
        case "Large":
            extraPrice = 30;
            break;
        default:
            extraPrice = 0;
    }
    return extraPrice;
}

function calculateSingleCupPrice(basePrice, sizePrice) {
    return basePrice + sizePrice;
}

function getPriceCategory(price) {
    if (price < 70) {
        return "Budget";
    } else if (price <= 100) {
        return "Regular";
    } else {
        return "Premium";
    }
}

function getValidQuantity() {
    let attempts = 0;
    let qty = 0;

    do {
        attempts++;
        let input = prompt(`Enter quantity (Attempt ${attempts} of 3):`);
        
        if (input === null) return null;

        qty = parseInt(input);

        if (!isNaN(qty) && qty > 0) {
            return qty;
        } else {
            alert("Please enter a valid positive number.");
        }
    } while (attempts < 3);

    alert("Maximum attempts reached. Defaulting to 1 cup.");
    return 1;
}

function simulatePreparation(quantity) {
    const prepContainer = document.getElementById("prep-log");
    prepContainer.innerHTML = "<strong>Order Preparation Progress:</strong><br>";

    let currentCup = 1;
    while (currentCup <= quantity) {
        prepContainer.innerHTML += `☕ Preparing cup ${currentCup} of ${quantity}...<br>`;
        currentCup++;
    }
    prepContainer.innerHTML += "✅ All cups are ready!";
}

function showOrderSummary(customerObj, coffeeObj, size, quantity, cupPrice, totalPrice, tier) {
    const summaryBox = document.getElementById("order-summary");
    summaryBox.style.display = "block";

    summaryBox.innerHTML = `
        <h3>Order Summary</h3>
        <p><strong>Customer Name:</strong> ${customerObj.name}</p>
        <p><strong>Coffee Selected:</strong> ${coffeeObj.name} (${coffeeObj.category})</p>
        <p><strong>Size:</strong> ${size}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>
        <p><strong>Price Per Cup:</strong> ${cupPrice} EGP (${tier} tier)</p>
        <p><strong>Total Price:</strong> ${totalPrice} EGP</p>
    `;
}

document.getElementById("order-btn").addEventListener("click", function () {
    if (!selectedCoffee) {
        alert("Please select a coffee from the menu first!");
        return;
    }

    const size = document.getElementById("size-select").value;
    
    const quantity = getValidQuantity();
    if (quantity === null) return;

    const sizePrice = getSizePrice(size);
    const cupPrice = calculateSingleCupPrice(selectedCoffee.price, sizePrice);
    
    let totalPrice = cupPrice * quantity;

    if (quantity >= 5) {
        totalPrice = totalPrice * 0.9;
    }

    const tier = getPriceCategory(cupPrice);

    showOrderSummary(customer, selectedCoffee, size, quantity, cupPrice, totalPrice, tier);
    simulatePreparation(quantity);
});

displayProducts();