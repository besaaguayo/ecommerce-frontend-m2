// Inicializa el carrito de compras como un array vacío
let cart = [];

// Intenta cargar el carrito desde el localStorage al iniciar
function loadCart() {
    const storedCart = localStorage.getItem('shoppingCart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
        renderCart(); // Renderiza el carrito si hay ítems guardados
    }
}

// Guarda el carrito en el localStorage
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Función principal para agregar un ítem al carrito
function addToCart(id, name, price) {
    // 1. Verificar si el producto ya existe en el carrito
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        // Si existe, solo incrementa la cantidad
        existingItem.quantity += 1;
    } else {
        // Si no existe, agrégalo al carrito
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    // Actualiza la interfaz y guarda
    renderCart();
    saveCart();
    alert(`"${name}" ha sido agregado al carrito.`);
}

// Función para eliminar un ítem del carrito
function removeItem(id) {
    // Filtra el array, manteniendo solo los ítems cuyo ID no coincida
    cart = cart.filter(item => item.id !== id);
    
    // Actualiza la interfaz y guarda
    renderCart();
    saveCart();
}

// Función para renderizar el carrito en el modal
function renderCart() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartCountEl = document.getElementById('cart-count');

    // Limpia el contenido actual del cuerpo de la tabla
    cartItemsEl.innerHTML = ''; 
    let total = 0;
    let itemCount = 0;

    // Itera sobre el carrito para crear las filas de la tabla
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        itemCount += item.quantity;

        // Crea la fila (<tr>) para el ítem
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price.toLocaleString('es-CL')}</td>
            <td>
                <input type="number" min="1" value="${item.quantity}" 
                       onchange="updateQuantity(${item.id}, this.value)" 
                       style="width: 60px;">
            </td>
            <td>$${subtotal.toLocaleString('es-CL')}</td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="removeItem(${item.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        cartItemsEl.appendChild(row);
    });

    // Actualiza el Total y el Contador del Navbar
    cartTotalEl.textContent = `$${total.toLocaleString('es-CL')}`;
    cartCountEl.textContent = cart.length; // Muestra la cantidad de productos únicos en el navbar
    
    // Si quieres que el contador muestre la suma de las cantidades:
    // cartCountEl.textContent = itemCount; 
}

// Función para actualizar la cantidad de un ítem
function updateQuantity(id, newQuantity) {
    const item = cart.find(i => i.id === id);
    const quantity = parseInt(newQuantity);

    if (item && quantity > 0) {
        item.quantity = quantity;
    } else if (item && quantity <= 0) {
        // Si la cantidad es 0 o menos, elimínalo
        removeItem(id);
        return; // Salir de la función para evitar el renderizado doble
    }

    renderCart();
    saveCart();
}

// Llama a la función de carga al iniciar para recuperar datos guardados
loadCart();