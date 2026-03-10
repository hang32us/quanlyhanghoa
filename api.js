const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxMUt4BvzwLRXyYRvENsYbzO9zbdB9BFZWZKwtQPdbMzfFIQw2404wGUp2-bN_iDgI/exec';

// --- Utility Functions ---
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.style.display = show ? 'flex' : 'none';
}

function formatCurrency(amount) {
    if (!amount && amount !== 0) return '0đ';
    // Xử lý nếu amount là chuỗi "50.000 đ" từ Google Sheet
    if (typeof amount === 'string') {
        if (amount.includes('đ')) return amount;
        amount = parseFloat(amount.replace(/[^\d.-]/g, ''));
    }
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
    } catch {
        return dateStr;
    }
}

// --- Fetch Data ---
async function fetchData(action) {
    try {
        const response = await fetch(`${SCRIPT_URL}?action=${action}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return data.success ? data : null;
    } catch (error) {
        console.warn(`Action ${action} failed or not implemented:`, error);
        return null;
    }
}

// --- Load Content ---
async function loadProducts() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:40px">Đang tải...</td></tr>';

    const data = await fetchData('getProducts');
    if (data && data.products) {
        window.productsData = data.products;
        tbody.innerHTML = '';
        data.products.forEach(p => {
            tbody.innerHTML += `
                <tr>
                    <td>${p.sku || ''}</td>
                    <td><b>${p.name || ''}</b></td>
                    <td><span class="badge badge-blue">${p.category || 'Phụ kiện'}</span></td>
                    <td><b style="color: var(--danger)">${p.importPrice ? formatCurrency(p.importPrice) : 0}</b></td>
                    <td><b style="color: var(--primary)">${p.salePrice ? formatCurrency(p.salePrice) : 0}</b></td>
                    <td>${p.stock || 0} ${p.unit || ''}</td>
                    <td><span class="badge badge-orange">${p.sampleStock || 0}</span></td>
                    <td><span class="badge ${p.status === 'Đang bán' ? 'badge-green' : 'badge-red'}">${p.status || 'Đang bán'}</span></td>
                    <td>
                        <button class="btn btn-icon" title="Sửa"><i data-lucide="edit-2" style="width:16px"></i></button>
                    </td>
                </tr>
            `;
        });
        if (data.products.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px">Không có sản phẩm nào</td></tr>';
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    } else {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px; color: var(--text-muted)">Không thể kết nối dữ liệu sản phẩm</td></tr>';
    }
}

async function loadOrders() {
    const dashTbody = document.getElementById('recentOrdersTableBody');
    const ordersTbody = document.getElementById('ordersTableBody');

    if (dashTbody) dashTbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:40px">Đang tải...</td></tr>';
    if (ordersTbody) ordersTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:40px">Đang tải...</td></tr>';

    const data = await fetchData('getOrders');
    if (data && data.orders) {
        if (dashTbody) dashTbody.innerHTML = '';
        if (ordersTbody) ordersTbody.innerHTML = '';

        data.orders.forEach((o, index) => {
            const rowHtml = `
                <tr>
                    <td><b>${o.orderID || o.id || ''}</b></td>
                    <td>${o.customer || ''}</td>
                    <td>${formatDate(o.date || o.orderDate)}</td>
                    <td><b style="color: var(--success)">${o.total || '0đ'}</b></td>
                    <td><span class="badge badge-green">${o.status || 'Hoàn thành'}</span></td>
                </tr>
            `;
            if (dashTbody && index < 5) dashTbody.innerHTML += rowHtml;

            if (ordersTbody) {
                ordersTbody.innerHTML += `
                    <tr>
                        <td><b>${o.orderID || o.id || ''}</b></td>
                        <td>${formatDate(o.date || o.orderDate)}</td>
                        <td>${o.customer || ''}</td>
                        <td><span class="badge badge-blue">${o.sku || ''}</span></td>
                        <td><b style="color: var(--success)">${o.total ? formatCurrency(o.total) : '0đ'}</b></td>
                        <td>${o.paymentMethod || 'Tiền mặt'}</td>
                        <td><span class="badge badge-green">${o.status || 'Hoàn thành'}</span></td>
                        <td><button class="btn btn-icon"><i data-lucide="eye" style="width:16px"></i></button></td>
                    </tr>
                `;
            }
        });

        if (data.orders.length === 0) {
            if (dashTbody) dashTbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:40px">Chưa có đơn hàng nào</td></tr>';
            if (ordersTbody) ordersTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:40px">Chưa có đơn hàng nào</td></tr>';
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    } else {
        const errorMsg = '<tr><td colspan="7" style="text-align:center; padding:40px; color: var(--text-muted)">Không thể kết nối dữ liệu đơn hàng</td></tr>';
        if (dashTbody) dashTbody.innerHTML = errorMsg;
        if (ordersTbody) ordersTbody.innerHTML = errorMsg;
    }
}

async function loadCustomers() {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px">Đang tải...</td></tr>';

    const data = await fetchData('getCustomers');
    if (data && data.customers) {
        window.customersData = data.customers;
        tbody.innerHTML = '';
        data.customers.forEach(c => {
            let statusBadge = 'badge-blue';
            const status = c.status || 'Chưa liên hệ';
            if (status === 'Thành công') statusBadge = 'badge-green';
            else if (status === 'Thất bại') statusBadge = 'badge-red';
            else if (status === 'Đang chốt' || status === 'Đợi báo giá') statusBadge = 'badge-orange';

            tbody.innerHTML += `
                <tr>
                    <td>${c.id || ''}</td>
                    <td><b>${c.name || ''}</b></td>
                    <td>${c.phone || ''}</td>
                    <td>${c.address || ''}</td>
                    <td><span class="badge badge-gray">${c.group || 'Khách lẻ'}</span></td>
                    <td>${formatCurrency(c.totalSpent || 0)}</td>
                    <td><span style="color: var(--danger)">${formatCurrency(c.debt || 0)}</span></td>
                    <td><span class="badge ${statusBadge}">${status}</span></td>
                </tr>
            `;
        });
        if (data.customers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px">Chưa có khách hàng</td></tr>';
        }
    }
}

async function loadSamples() {
    const tbody = document.getElementById('samplesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px">Đang tải...</td></tr>';

    const data = await fetchData('getSamples');
    if (data && data.samples) {
        tbody.innerHTML = '';
        let countReceived = 0;
        let countSent = 0;

        data.samples.forEach(s => {
            const typeValue = s.type || 'Gửi đi | 寄出';
            const isSent = typeValue.includes('Gửi') || typeValue.includes('寄出');

            const qty = Number(s.quantity) || 1;
            if (isSent) countSent += qty;
            else countReceived += qty;

            const typeBadge = isSent ? 'badge-blue' : 'badge-orange';
            const statusBadge = (s.status && (s.status.includes('Đã nhận') || s.status.includes('已签收'))) ? 'badge-green' : 'badge-gray';

            tbody.innerHTML += `
                <tr>
                    <td>${formatDate(s.date)}</td>
                    <td><span class="badge ${typeBadge}">${typeValue}</span></td>
                    <td><b>${s.partner || s.customer || ''}</b></td>
                    <td>${s.sku || ''}</td>
                    <td>${s.productName || ''}</td>
                    <td>${qty}</td>
                    <td><span class="badge ${statusBadge}">${s.status || ''}</span></td>
                    <td>${s.note || ''}</td>
                </tr>
            `;
        });

        const countReceivedEl = document.getElementById('countReceivedSamples');
        const countSentEl = document.getElementById('countSentSamples');
        if (countReceivedEl) countReceivedEl.innerText = countReceived;
        if (countSentEl) countSentEl.innerText = countSent;

        if (data.samples.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:40px">Chưa có hàng mẫu</td></tr>';
        }
    }
}

async function loadCashflow() {
    const tbody = document.getElementById('cashflowTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px">Đang tải...</td></tr>';

    const data = await fetchData('getCashflow');
    if (data && data.cashflow) {
        let balance = 0;
        tbody.innerHTML = '';
        data.cashflow.forEach(c => {
            const isIncome = c.type === 'Thu';
            const amountStr = c.amount?.toString() || '0';
            const amount = parseFloat(amountStr.replace(/[^\d.-]/g, ''));
            balance += (isIncome ? amount : -amount);

            tbody.innerHTML += `
                <tr>
                    <td>${formatDate(c.date)}</td>
                    <td><span class="badge ${isIncome ? 'badge-green' : 'badge-red'}">${c.type}</span></td>
                    <td>${c.category || ''}</td>
                    <td><b style="color: ${isIncome ? 'var(--success)' : 'var(--danger)'}">${formatCurrency(amount)}</b></td>
                    <td>${c.account || ''}</td>
                    <td>${c.description || ''}</td>
                </tr>
            `;
        });
        const balEl = document.getElementById('currentBalance');
        if (balEl) balEl.innerText = formatCurrency(balance);
    } else {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color: var(--text-muted)">Dữ liệu dòng tiền chưa sẵn sàng</td></tr>';
    }
}

// --- Refresh All Data ---
async function refreshAllData() {
    showLoading(true);

    const d = new Date();
    const dateEl = document.getElementById('currentDate');
    if (dateEl) dateEl.innerText = `${d.getDate()} Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;

    await Promise.all([
        loadProducts(),
        loadOrders(),
        loadCustomers(),
        loadSamples(),
        loadCashflow()
    ]);

    updateDropdowns();
    showLoading(false);
}

function updateDropdowns() {
    // Populate dropdowns for Samples and Orders
    const dropdownConfigs = [
        { id: 'sampleCustomer', data: window.customersData, label: 'Chọn khách hàng...' },
        { id: 'orderCustomer', data: window.customersData, label: 'Chọn khách hàng...' },
        { id: 'sampleSKU', data: window.productsData, label: 'Chọn sản phẩm...', useSKU: true },
        { id: 'orderSKU', data: window.productsData, label: 'Chọn sản phẩm...', useSKU: true }
    ];

    dropdownConfigs.forEach(config => {
        const el = document.getElementById(config.id);
        if (el && config.data) {
            el.innerHTML = `<option value="">${config.label}</option>`;
            config.data.forEach(item => {
                const option = document.createElement('option');
                option.value = config.useSKU ? item.sku : item.name;
                option.textContent = config.useSKU ? `${item.name} (${item.sku})` : item.name;
                el.appendChild(option);
            });
        }
    });
}

// Modal functions
function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.style.display = 'flex';
}
function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.style.display = 'none';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) refreshBtn.addEventListener('click', refreshAllData);

    // Gán sự kiện cho các nút mở Modal
    const addProductBtn = document.getElementById('addProductBtn');
    const addCustomerBtn = document.getElementById('addCustomerBtn');
    const addSampleBtn = document.getElementById('addSampleBtn');
    const addOrderBtn = document.getElementById('addOrderBtn');

    if (addProductBtn) addProductBtn.addEventListener('click', () => openModal('productModal'));
    if (addCustomerBtn) addCustomerBtn.addEventListener('click', () => openModal('customerModal'));
    if (addSampleBtn) addSampleBtn.addEventListener('click', () => openModal('sampleModal'));
    if (addOrderBtn) addOrderBtn.addEventListener('click', () => openModal('orderModal'));

    // Hàm xử lý gửi Form (Hỗ trợ addProduct, addCustomer, addSample)
    async function handleFormSubmit(e, action, modalId) {
        e.preventDefault();
        showLoading(true);

        // Chuẩn bị payload và định dạng dữ liệu (số/chữ)
        let payload = { action: action };

        if (action === 'addProduct') {
            payload.name = document.getElementById('productName').value;
            payload.sku = document.getElementById('productSKU').value;
            payload.importPrice = parseFloat(document.getElementById('productImportPrice').value) || 0;
            payload.salePrice = parseFloat(document.getElementById('productSalePrice').value) || 0;
            payload.status = document.getElementById('productStatus').value;
            payload.sampleStock = parseInt(document.getElementById('productSampleStock').value) || 0;
        } else if (action === 'addCustomer') {
            payload.name = document.getElementById('customerName').value;
            payload.phone = document.getElementById('customerPhone').value; // Keep as string for leading zero
            payload.address = document.getElementById('customerAddress').value;
            payload.group = document.getElementById('customerGroup').value;
            payload.status = document.getElementById('customerStatus').value;
        } else if (action === 'addSample') {
            payload.type = document.getElementById('sampleType').value;
            const isSent = payload.type.includes('Gửi') || payload.type.includes('寄出');
            payload.partner = isSent ? document.getElementById('sampleCustomer').value : document.getElementById('sampleSupplier').value;
            payload.sku = document.getElementById('sampleSKU').value;
            payload.quantity = parseInt(document.getElementById('sampleQuantity').value) || 1;
            payload.status = document.getElementById('sampleStatus').value;
            payload.note = document.getElementById('sampleNote').value;
        } else if (action === 'addOrder') {
            payload.customer = document.getElementById('orderCustomer').value;
            payload.sku = document.getElementById('orderSKU').value;
            payload.total = parseFloat(document.getElementById('orderTotal').value) || 0;
            payload.paymentMethod = document.getElementById('orderPayment').value;
        }

        try {
            // Gửi qua POST với Body là JSON để GAS nhận diện qua postData
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (result.success) {
                alert('Thành công!');
                closeModal(modalId);
                if (e.target) e.target.reset();
                refreshAllData();
            } else {
                alert('Lỗi: ' + (result.error || 'Dữ liệu không hợp lệ'));
            }
        } catch (error) {
            console.error('Submit error:', error);
            // Thử lại qua GET (URL params) nếu cần
            try {
                const params = new URLSearchParams({
                    action: action,
                    data: JSON.stringify(payload)
                });
                const response = await fetch(`${SCRIPT_URL}?${params.toString()}`);
                const result = await response.json();
                if (result.success) {
                    alert('Thành công!');
                    closeModal(modalId);
                    if (e.target) e.target.reset();
                    refreshAllData();
                } else {
                    alert('Lỗi: ' + (result.error || 'Server không phản hồi'));
                }
            } catch (e2) {
                alert('Không thể kết nối với Google Sheet.');
            }
        } finally {
            showLoading(false);
        }
    }

    // Gán sự kiện submit cho các form
    const productForm = document.getElementById('productForm');
    const customerForm = document.getElementById('customerForm');
    const sampleForm = document.getElementById('sampleForm');
    const orderForm = document.getElementById('orderForm');

    if (productForm) productForm.addEventListener('submit', (e) => handleFormSubmit(e, 'addProduct', 'productModal'));
    if (customerForm) customerForm.addEventListener('submit', (e) => handleFormSubmit(e, 'addCustomer', 'customerModal'));
    if (sampleForm) sampleForm.addEventListener('submit', (e) => handleFormSubmit(e, 'addSample', 'sampleModal'));
    if (orderForm) orderForm.addEventListener('submit', (e) => handleFormSubmit(e, 'addOrder', 'orderModal'));

    // Gán Global cho app.js gọi hoặc modals gọi
    window.closeModal = closeModal;
    window.openModal = openModal;

    refreshAllData();
});
