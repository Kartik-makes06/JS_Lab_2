let billItems = [];

// Predefined quantities adjustment
function adjustPredefinedQty(itemId, amount) {
    const qtyInput = document.getElementById(`qty-${itemId}`);
    if (!qtyInput) return;
    let currentQty = Number(qtyInput.value);
    let newQty = currentQty + amount;
    if (newQty < 1) newQty = 1;
    qtyInput.value = newQty;
}

// Add Predefined Item from Catalog
function addPredefinedToBill(itemId, name, price) {
    const qtyInput = document.getElementById(`qty-${itemId}`);
    if (!qtyInput) return;
    
    const quantity = Number(qtyInput.value);
    if (quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
    }
    
    addItemToBill(name, price, quantity);
    
    // Reset quantity back to 1 on the card
    qtyInput.value = 1;
}

// Add Custom Item from the Manual Form
function addCustomItem() {
    const productInput = document.getElementById("custom-product");
    const priceInput = document.getElementById("custom-price");
    const quantityInput = document.getElementById("custom-quantity");
    
    if (!productInput || !priceInput || !quantityInput) return;

    const name = productInput.value.trim();
    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);
    
    if (name === "" || price <= 0 || quantity <= 0) {
        alert("Please enter valid details (Product Name, positive Price, and positive Quantity)");
        return;
    }
    
    addItemToBill(name, price, quantity);
    
    // Clear custom input fields
    productInput.value = "";
    priceInput.value = "";
    quantityInput.value = "1";
}

// Helper to push items and merge duplicates
function addItemToBill(name, price, quantity) {
    // Check if item already exists in the bill
    const existingIndex = billItems.findIndex(item => item.name.toLowerCase() === name.toLowerCase() && item.price === price);
    
    if (existingIndex > -1) {
        billItems[existingIndex].quantity += quantity;
        billItems[existingIndex].total = billItems[existingIndex].price * billItems[existingIndex].quantity;
    } else {
        billItems.push({
            name: name,
            price: price,
            quantity: quantity,
            total: price * quantity
        });
    }
    
    updateBillUI();
}

// Delete specific item from the list
function deleteItem(index) {
    billItems.splice(index, 1);
    updateBillUI();
}

// Clear all items
function clearBill() {
    billItems = [];
    updateBillUI();
}

// Checkout simulation
function checkoutBill() {
    if (billItems.length === 0) {
        alert("Your bill is empty. Add some items to checkout!");
        return;
    }
    
    let totalItems = billItems.reduce((acc, item) => acc + item.quantity, 0);
    let subtotal = billItems.reduce((acc, item) => acc + item.total, 0);
    let gst = subtotal * 0.18;
    let grandTotal = subtotal + gst;
    
    alert(`🛒 Checkout Summary:\n\nTotal Items: ${totalItems}\nSubtotal: ₹${subtotal.toFixed(2)}\nGST (18%): ₹${gst.toFixed(2)}\nGrand Total: ₹${grandTotal.toFixed(2)}\n\nThank you for shopping at TrendTech!`);
    
    clearBill();
}

// Re-render table and update all calculations
function updateBillUI() {
    const tableBody = document.getElementById("billBody");
    if (!tableBody) return;
    
    tableBody.innerHTML = "";
    
    if (billItems.length === 0) {
        tableBody.innerHTML = `
            <tr id="empty-row">
                <td colspan="5" class="empty-message">No items in the bill yet. Click "Add to Bill" above or add a custom item.</td>
            </tr>
        `;
        
        document.getElementById("subtotal").innerText = "0.00";
        document.getElementById("gst").innerText = "0.00";
        document.getElementById("grandTotal").innerText = "0.00";
        return;
    }
    
    let subtotal = 0;
    
    billItems.forEach((item, index) => {
        subtotal += item.total;
        
        const row = document.createElement("tr");
        
        row.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>₹${item.total.toFixed(2)}</td>
            <td><button class="btn-delete" onclick="deleteItem(${index})" title="Remove item">×</button></td>
        `;
        
        tableBody.appendChild(row);
    });
    
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;
    
    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);
}