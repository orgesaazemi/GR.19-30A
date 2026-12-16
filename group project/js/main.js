
const perfumes = [
    {
        id: 1,
        name: "Velvet Bloom",
        category: "For her",
        price: 68,
        image: "https://fragrancesthamanacreya.be/cdn/shop/files/C198426A-320E-4651-8E2F-9F8D83FE6BBE.png?v=1775295811"
    },
    {
        id: 2,
        name: "Cedar No. 04",
        category: "For him",
        price: 74,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600"
    },
    {
        id: 3,
        name: "Soft Hours",
        category: "Unisex",
        price: 62,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600"
    },
    {
        id: 4,
        name: "Golden Skin",
        category: "For her",
        price: 79,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600"
    },
    {
        id: 5,
        name: "After Dark",
        category: "For him",
        price: 85,
       image: "https://mk-ae.com/cdn/shop/collections/IMG-5625.jpg?v=1753258509"
    },
    {
        id: 6,
        name: "Sunday Muse",
        category: "Unisex",
        price: 70,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600"
    },
    {
        id: 7,
        name: "Rose Theory",
        category: "For her",
        price: 76,
        image: "https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI1LTA0L3NyLWltYWdlLTA0MDQyMDI1LW1rMDktcy00MjhfMS5qcGc.jpg"
    },
    {
        id: 8,
        name: "Coastline",
        category: "Unisex",
        price: 65,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600"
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

