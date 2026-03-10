// Định nghĩa các nhãn Tiếng Việt & Tiếng Trung Song Ngữ
const LANGS = {
    vi: {
        sidebar: {
            mainMenu: "QUẢN LÝ CHÍNH | 主要管理", operationMenu: "VẬN HÀNH | 运营", reportMenu: "BÁO CÁO | 报表",
            dashboard: "Bảng điều khiển | 仪表板", products: "Kho sản phẩm | 产品库", orders: "Đơn hàng | 订单",
            customers: "Khách hàng | 客户", samples: "Hàng mẫu | 样品", cashflow: "Dòng tiền | 资金流", analytics: "Phân tích | 分析"
        },
        header: { refresh: "Cập nhật | 更新", search: "Tìm kiếm | 搜索..." },
        dashboard: {
            recentOrdersTitle: "Đơn hàng gần đây | 最近订单", orderID: "Mã đơn | 订单号", customer: "Khách hàng | 客户", orderDate: "Ngày đặt | 下单日期",
            total: "Tổng tiền | 总金额", status: "Trạng thái | 状态", loading: "Đang tải | 加载中...", trendTitle: "Xu hướng doanh thu | 收入趋势"
        },
        products: {
            title: "Danh sách sản phẩm | 产品列表", addBtnText: "Thêm sản phẩm | 添加产品", SKU: "Mã SP | 产品编码", name: "Tên sản phẩm | 产品名称", category: "Danh mục | 分类",
            importPrice: "Giá nhập | 进价", price: "Giá bán | 售价", stock: "Tồn kho | 库存", sampleStock: "Tồn mẫu | 样品库存", status: "Trạng thái | 状态", action: "Thao tác | 操作", loading: "Đang tải | 加载中..."
        },
        orders: {
            title: "Quản lý đơn hàng | 订单管理", addBtnText: "Tạo đơn hàng | 创建订单", orderID: "Mã đơn | 订单号", date: "Ngày | 日期", customer: "Khách hàng | 客户", total: "Tổng tiền | 总金额",
            paymentMethod: "Thanh toán | 付款方式", status: "Trạng thái | 状态", detail: "Chi tiết | 详情", loading: "Đang tải | 加载中..."
        },
        customers: {
            title: "Danh sách khách hàng | 客户列表", addBtnText: "Thêm khách hàng | 添加 khách hàng", id: "Mã KH | 客户编号", name: "Họ tên | 姓名", phone: "SĐT | 手机号",
            address: "Địa chỉ | 地址", group: "Nhóm | 分组", totalSpent: "Tổng chi tiêu | 总消费", debt: "Công nợ | 欠款", status: "Trạng thái | 状态", loading: "Đang tải | 加载中..."
        },
        samples: {
            title: "Quản lý hàng mẫu | 样品管理", addBtnText: "Tạo phiếu mẫu | 创建样品单", date: "Ngày | 日期", type: "Loại | 类型", customer: "Đối tác | 合作伙伴", SKU: "Mã SP | 产品编码",
            productName: "Tên sản phẩm | 产品名称", quantity: "Số lượng | 数量", status: "Trạng thái | 状态", note: "Ghi chú | 备注", loading: "Đang tải | 加载中...",
            totalReceived: "Tổng đã nhận | 总收入样品", totalSent: "Tổng đã gửi | 总寄出样品"
        },
        cashflow: {
            title: "Quản lý dòng tiền | 资金流管理", currentBalanceHeader: "SỐ DƯ HIỆN TẠI | 当前余额", date: "Ngày | 日期", type: "Loại | 类型", category: "Hạng mục | 分类",
            amount: "Số tiền | 金额", account: "Tài khoản | 账户", description: "Mô tả | 描述", loading: "Đang tải | 加载中..."
        },
        analytics: { title: "Báo cáo & Phân tích | 报表与分析", developing: "Chức năng đang phát triển | 功能开发中..." },
        productModal: {
            title: "Thêm sản phẩm mới | 添加新产品", nameLabel: "Tên sản phẩm * | 产品名称", SKULabel: "Mã SP * | 产品编码", importPriceLabel: "Giá nhập * | 进价", priceLabel: "Giá bán * | 售价",
            statusLabel: "Trạng thái | 状态", statusOption1: "Đang bán | 在售", statusOption2: "Ngừng bán | 停售", sampleStockLabel: "Tồn kho mẫu ban đầu * | 初始样品库存",
            cancelBtn: "Hủy | 取消", submitBtn: "Thêm sản phẩm | 添加 sản phẩm"
        },
        sampleModal: {
            title: "Tạo phiếu hàng mẫu | 创建样品单", typeLabel: "Loại giao dịch * | 交易类型", typeOption1: "Ghi nhận gửi cho khách | 寄给客户", typeOption2: "Ghi nhận nhận từ xưởng | 收到工厂",
            customerLabel: "Khách hàng * | 客户", supplierLabel: "Nhà cung cấp / Xưởng | 供应商/工厂", productLabel: "Sản phẩm * | 产品",
            quantityLabel: "Số lượng * | 数量", statusLabel: "Trạng thái | 状态", statusOption1: "Đang giao | 配送中", statusOption2: "Đã nhận | 已签收", noteLabel: "Ghi chú | 备注",
            loadingCustomer: "Đang tải | 加载中...", loadingProduct: "Đang tải | 加载中...",
            cancelBtn: "Hủy | 取消", submitBtn: "Lưu thông tin | 保存信息"
        },
        customerModal: {
            title: "Thêm khách hàng mới | 添加 khách hàng mới", nameLabel: "Họ tên * | 姓名", phoneLabel: "Số điện thoại * | 手机号",
            addressLabel: "Địa chỉ | 地址", groupLabel: "Nhóm khách hàng | 客户分组", groupOption1: "Khách lẻ | 零售客户", groupOption2: "Khách sỉ | 批发 khách hàng", groupOption3: "VIP",
            statusLabel: "Trạng thái | 状态", statusOption1: "Chưa liên hệ | 未联系", statusOption2: "Đợi báo giá | 待报价", statusOption3: "Đã báo giá | 已报价", statusOption4: "Đang chốt | 洽谈中", statusOption5: "Thành công | 成功", statusOption6: "Thất bại | 失败",
            cancelBtn: "Hủy | 取消", submitBtn: "Thêm khách hàng | 添加 khách hàng"
        },
        orderModal: {
            title: "Tạo đơn hàng mới | 创建新订单", customerLabel: "Khách hàng * | 客户", productLabel: "Sản phẩm * | 产品", totalLabel: "Tổng tiền | 总金额",
            paymentLabel: "Thanh toán | 付款方式", cancelBtn: "Hủy | 取消", submitBtn: "Tạo đơn hàng | 创建订单"
        }
    }
};

// Đặt cả hai chế độ chọn đều là song ngữ
LANGS.zh = LANGS.vi;

let currentLang = "vi";

// Hàm trợ giúp gán text an toàn
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
}
function setPlaceholder(id, text) {
    const el = document.getElementById(id);
    if (el) el.placeholder = text;
}

// Hàm cập nhật toàn bộ giao diện
function updateLanguage() {
    const l = LANGS[currentLang];

    // Sidebar
    setText('sidebar_mainMenu', l.sidebar.mainMenu);
    setText('sidebar_operationMenu', l.sidebar.operationMenu);
    setText('sidebar_reportMenu', l.sidebar.reportMenu);
    setText('sidebar_dashboard', l.sidebar.dashboard);
    setText('sidebar_products', l.sidebar.products);
    setText('sidebar_orders', l.sidebar.orders);
    setText('sidebar_customers', l.sidebar.customers);
    setText('sidebar_samples', l.sidebar.samples);
    setText('sidebar_cashflow', l.sidebar.cashflow);
    setText('sidebar_analytics', l.sidebar.analytics);

    // Header
    setText('header_refresh', l.header.refresh);
    setPlaceholder('searchBox', l.header.search);

    // Page Title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        // Tìm page hiện tại đang active
        const activeNav = document.querySelector('.nav-item.active');
        if (activeNav) {
            const pageKey = activeNav.getAttribute('data-page');
            pageTitle.innerText = l.sidebar[pageKey] || l.sidebar.dashboard;
        }
    }

    // Dashboard
    setText('dashboard_recentOrdersTitle', l.dashboard.recentOrdersTitle);
    setText('dashboard_orderID', l.dashboard.orderID);
    setText('dashboard_customer', l.dashboard.customer);
    setText('dashboard_orderDate', l.dashboard.orderDate);
    setText('dashboard_total', l.dashboard.total);
    setText('dashboard_status', l.dashboard.status);
    setText('dashboard_loading', l.dashboard.loading);
    setText('dashboard_trendTitle', l.dashboard.trendTitle);

    // Products
    setText('products_title', l.products.title);
    setText('products_addBtnText', l.products.addBtnText);
    setText('products_SKU', l.products.SKU);
    setText('products_name', l.products.name);
    setText('products_category', l.products.category);
    setText('products_importPrice', l.products.importPrice);
    setText('products_price', l.products.price);
    setText('products_stock', l.products.stock);
    setText('products_sampleStock', l.products.sampleStock);
    setText('products_status', l.products.status);
    setText('products_action', l.products.action);
    setText('products_loading', l.products.loading);

    // Orders
    setText('orders_title', l.orders.title);
    setText('orders_addBtnText', l.orders.addBtnText);
    setText('orders_orderID', l.orders.orderID);
    setText('orders_date', l.orders.date);
    setText('orders_customer', l.orders.customer);
    setText('orders_total', l.orders.total);
    setText('orders_paymentMethod', l.orders.paymentMethod);
    setText('orders_status', l.orders.status);
    setText('orders_detail', l.orders.detail);
    setText('orders_loading', l.orders.loading);

    // Customers
    setText('customers_title', l.customers.title);
    setText('customers_addBtnText', l.customers.addBtnText);
    setText('customers_id', l.customers.id);
    setText('customers_name', l.customers.name);
    setText('customers_phone', l.customers.phone);
    setText('customers_address', l.customers.address);
    setText('customers_group', l.customers.group);
    setText('customers_totalSpent', l.customers.totalSpent);
    setText('customers_debt', l.customers.debt);
    setText('customers_status', l.customers.status);
    setText('customers_loading', l.customers.loading);

    // Samples
    setText('samples_title', l.samples.title);
    setText('samples_addBtnText', l.samples.addBtnText);
    setText('samples_date', l.samples.date);
    setText('samples_type', l.samples.type);
    setText('samples_customer', l.samples.customer);
    setText('samples_SKU', l.samples.SKU);
    setText('samples_productName', l.samples.productName);
    setText('samples_quantity', l.samples.quantity);
    setText('samples_status', l.samples.status);
    setText('samples_note', l.samples.note);
    setText('samples_loading', l.samples.loading);
    setText('samples_totalReceived', l.samples.totalReceived);
    setText('samples_totalSent', l.samples.totalSent);

    // Cashflow
    setText('cashflow_title', l.cashflow.title);
    setText('cashflow_currentBalanceHeader', l.cashflow.currentBalanceHeader);
    setText('cashflow_date', l.cashflow.date);
    setText('cashflow_type', l.cashflow.type);
    setText('cashflow_category', l.cashflow.category);
    setText('cashflow_amount', l.cashflow.amount);
    setText('cashflow_account', l.cashflow.account);
    setText('cashflow_description', l.cashflow.description);
    setText('cashflow_loading', l.cashflow.loading);

    // Analytics
    setText('analytics_title', l.analytics.title);
    setText('analytics_developing', l.analytics.developing);

    // Modal
    setText('productModal_title', l.productModal.title);
    setText('productModal_nameLabel', l.productModal.nameLabel);
    setText('productModal_SKULabel', l.productModal.SKULabel);
    setText('productModal_importPriceLabel', l.productModal.importPriceLabel);
    setText('productModal_priceLabel', l.productModal.priceLabel);
    setText('productModal_statusLabel', l.productModal.statusLabel);
    setText('productModal_statusOption1', l.productModal.statusOption1);
    setText('productModal_statusOption2', l.productModal.statusOption2);
    setText('productModal_sampleStockLabel', l.productModal.sampleStockLabel);
    setText('productModal_cancelBtn', l.productModal.cancelBtn);
    setText('productModal_submitBtn', l.productModal.submitBtn);

    setText('sampleModal_title', l.sampleModal.title);
    setText('sampleModal_typeLabel', l.sampleModal.typeLabel);
    setText('sampleModal_typeOption1', l.sampleModal.typeOption1);
    setText('sampleModal_typeOption2', l.sampleModal.typeOption2);
    setText('sampleModal_customerLabel', l.sampleModal.customerLabel);
    setText('sampleModal_supplierLabel', l.sampleModal.supplierLabel);
    setText('sampleModal_productLabel', l.sampleModal.productLabel);
    setText('sampleModal_quantityLabel', l.sampleModal.quantityLabel);
    setText('sampleModal_statusLabel', l.sampleModal.statusLabel);
    setText('sampleModal_statusOption1', l.sampleModal.statusOption1);
    setText('sampleModal_statusOption2', l.sampleModal.statusOption2);
    setText('sampleModal_noteLabel', l.sampleModal.noteLabel);
    setText('sampleModal_loadingCustomer', l.sampleModal.loadingCustomer);
    setText('sampleModal_loadingProduct', l.sampleModal.loadingProduct);
    setText('sampleModal_cancelBtn', l.sampleModal.cancelBtn);
    setText('sampleModal_submitBtn', l.sampleModal.submitBtn);

    setText('customerModal_title', l.customerModal.title);
    setText('customerModal_nameLabel', l.customerModal.nameLabel);
    setText('customerModal_phoneLabel', l.customerModal.phoneLabel);
    setText('customerModal_addressLabel', l.customerModal.addressLabel);
    setText('customerModal_groupLabel', l.customerModal.groupLabel);
    setText('customerModal_groupOption1', l.customerModal.groupOption1);
    setText('customerModal_groupOption2', l.customerModal.groupOption2);
    setText('customerModal_groupOption3', l.customerModal.groupOption3);
    setText('customerModal_statusLabel', l.customerModal.statusLabel);
    setText('customerModal_statusOption1', l.customerModal.statusOption1);
    setText('customerModal_statusOption2', l.customerModal.statusOption2);
    setText('customerModal_statusOption3', l.customerModal.statusOption3);
    setText('customerModal_statusOption4', l.customerModal.statusOption4);
    setText('customerModal_statusOption5', l.customerModal.statusOption5);
    setText('customerModal_statusOption6', l.customerModal.statusOption6);
    setText('customerModal_cancelBtn', l.customerModal.cancelBtn);
    setText('customerModal_submitBtn', l.customerModal.submitBtn);

    setText('orderModal_title', l.orderModal.title);
    setText('orderModal_customerLabel', l.orderModal.customerLabel);
    setText('orderModal_productLabel', l.orderModal.productLabel);
    setText('orderModal_totalLabel', l.orderModal.totalLabel);
    setText('orderModal_paymentLabel', l.orderModal.paymentLabel);
    setText('orderModal_cancelBtn', l.orderModal.cancelBtn);
    setText('orderModal_submitBtn', l.orderModal.submitBtn);
}

// Khởi tạo
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') lucide.createIcons();

    const langSwitcher = document.getElementById('languageSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('change', function () {
            currentLang = this.value;
            updateLanguage();
        });
    }
    updateLanguage();

    // Logic chuyển tab
    const navItems = document.querySelectorAll('.nav-item');
    const pageSections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            pageSections.forEach(section => section.style.display = 'none');

            const targetPage = item.getAttribute('data-page');
            if (targetPage) {
                const targetContent = document.getElementById(targetPage);
                if (targetContent) {
                    targetContent.style.display = 'block';
                    updateLanguage(); // Cập nhật lại title khi đổi tab
                }
            }
        });
    });
});