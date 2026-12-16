
const perfumes = [
    {
        id: 1,
        name: "Velvet Bloom",
        category: "For her",
        price: 68,
        image: "images/velvet-bloom.jpg"
    },
    {
        id: 2,
        name: "Cedar No. 04",
        category: "For him",
        price: 74,
        image: "images/cedar-no-04.jpg"
    },
    {
        id: 3,
        name: "Soft Hours",
        category: "For her",
        price: 62,
        image: "images/soft-hour.jpg"
    },
    {
        id: 4,
        name: "Golden Skin",
        category: "Unisex",
        price: 79,
        image: "images/golden-skin.jpg"
    },
    {
        id: 5,
        name: "After Dark",
        category: "For him",
        price: 85,
       image: "images/after-dark.jpg"
    },
    {
        id: 6,
        name: "Sunday Muse",
        category: "Unisex",
        price: 70,
        image: "images/sunday-muse.jpg"
    },
    {
        id: 7,
        name: "Rose Theory",
        category: "For her",
        price: 76,
        image: "images/rose-theory,jpg.avif"
    },
    {
        id: 8,
        name: "Coastline",
        category: "Unisex",
        price: 65,
        image: "images/coastline.jpg"
    }
];

let cart = [];
let currentFilter = "All";

function displayProducts(list) {
    const container = document.getElementById("products");

    container.innerHTML = "";

    list.forEach(perfume => {
        container.innerHTML += `
            <div class="product">
                <img src="${perfume.image}" alt="${perfume.name}">
                <h3>${perfume.name}</h3>
                <p>${perfume.category}</p>
                <h4>€${perfume.price}</h4>
                <button onclick="addToCart(${perfume.id})">
                    Add to Bag +
                </button>
            </div>
        `;
    });

    if (list.length === 0) {
        container.innerHTML = "<p>No perfumes found.</p>";
    }
}

function filterProducts(category) {
    currentFilter = category;

    if (category === "All") {
        displayProducts(perfumes);
    } else {
        const filtered = perfumes.filter(
            perfume => perfume.category === category
        );

        displayProducts(filtered);
    }
}

function searchProducts() {
    const text = document.getElementById("search").value.toLowerCase();

    const results = perfumes.filter(perfume => {
        const matchesName = perfume.name.toLowerCase().includes(text);
        const matchesCategory = perfume.category.toLowerCase().includes(text);
        const matchesFilter = currentFilter === "All" ||
            perfume.category === currentFilter;

        return (matchesName || matchesCategory) && matchesFilter;
    });

    displayProducts(results);
}

function addToCart(id) {
    const perfume = perfumes.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...perfume, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    const items = document.getElementById("cartItems");
    const total = document.getElementById("total");

    items.innerHTML = "";

    let sum = 0;
    let count = 0;

    cart.forEach(item => {
        sum += item.price * item.quantity;
        count += item.quantity;

        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>€${item.price} × ${item.quantity}</p>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    total.textContent = sum.toFixed(2);
    document.getElementById("cartCount").textContent = count;
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() {
    document.getElementById("cart").classList.add("active");
}

function closeCart() {
    document.getElementById("cart").classList.remove("active");
}

function checkout() {
    const message = document.getElementById("checkoutMessage");

    if (cart.length === 0) {
        message.textContent = "Your bag is empty!";
    } else {
        message.textContent =
            "Demo checkout: no real order or payment is processed.";
    }
}

document.getElementById("newsletter").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    document.getElementById("message").textContent =
        "Thank you for subscribing!";

    this.reset();
});

displayProducts(perfumes);
updateCart();