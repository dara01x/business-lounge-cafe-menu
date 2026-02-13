// Dashboard JavaScript - Business Lounge Cafe Admin Panel

class DashboardManager {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'dashboard';
        this.editingItem = null;
        this.defaultCredentials = {
            username: 'admin',
            password: 'business2024'
        };
        
        this.subcategoryOptions = {
            drinks: [
                { value: 'ice-coffee', label: '❄️ Ice Coffee' },
                { value: 'hot-coffee', label: '☕ Hot Coffee' },
                { value: 'espresso', label: '☕ Espresso' },
                { value: 'diet-coffee', label: '🥗 Diet Coffee' },
                { value: 'diet-ice', label: '❄️ Diet Ice Coffee' },
                { value: 'matcha', label: '🍃 Matcha' },
                { value: 'mojito', label: '🍹 Mojito' },
                { value: 'mocktails', label: '🍸 Mocktails' },
                { value: 'redbull', label: '⚡ Redbull' },
                { value: 'milkshake', label: '🍧 Milkshake' },
                { value: 'frappe', label: '🍨 Frappe' },
                { value: 'ice-tea', label: '🍵 Ice Tea' },
                { value: 'hot-tea', label: '🔥 Hot Tea' },
                { value: 'smoothie', label: '🍹 Smoothie' }
            ]
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
        this.updateStats();
    }

    // Authentication Methods
    checkAuthStatus() {
        const isLoggedIn = sessionStorage.getItem('dashboard_logged_in') === 'true';
        if (isLoggedIn) {
            this.currentUser = sessionStorage.getItem('dashboard_user') || 'Admin';
            this.showDashboard();
        } else {
            this.showLogin();
        }
    }

    login(username, password) {
        if (username === this.defaultCredentials.username && password === this.defaultCredentials.password) {
            sessionStorage.setItem('dashboard_logged_in', 'true');
            sessionStorage.setItem('dashboard_user', username);
            this.currentUser = username;
            this.showDashboard();
            this.showToast('Welcome back!', 'Login successful', 'success');
            return true;
        } else {
            this.showToast('Login Failed', 'Invalid username or password', 'error');
            return false;
        }
    }

    logout() {
        sessionStorage.removeItem('dashboard_logged_in');
        sessionStorage.removeItem('dashboard_user');
        this.currentUser = null;
        this.showLogin();
        this.showToast('Logged Out', 'You have been logged out successfully', 'info');
    }

    showLogin() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('dashboardContent').classList.add('hidden');
    }

    showDashboard() {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('dashboardContent').classList.remove('hidden');
        document.getElementById('adminName').textContent = this.currentUser;
        this.updateStats();
        this.loadCurrentSection();
    }

    // Navigation Methods
    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(`${sectionName}Section`).classList.add('active');

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            drinks: 'Drinks Management',
            desserts: 'Desserts Management',
            hookah: 'Hookah Management',
            settings: 'Settings'
        };
        document.getElementById('pageTitle').textContent = titles[sectionName] || 'Dashboard';

        this.currentSection = sectionName;
        this.loadCurrentSection();
    }

    loadCurrentSection() {
        switch (this.currentSection) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'drinks':
                this.loadItemsTable('drinks');
                break;
            case 'desserts':
                this.loadItemsTable('desserts');
                break;
            case 'hookah':
                this.loadItemsTable('hookah');
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    // Dashboard Methods
    loadDashboard() {
        this.updateStats();
    }

    updateStats() {
        const stats = window.menuDataManager.getStatistics();
        document.getElementById('drinksCount').textContent = stats.drinks;
        document.getElementById('dessertsCount').textContent = stats.desserts;
        document.getElementById('hookahCount').textContent = stats.hookah;
        document.getElementById('totalItems').textContent = stats.total;
    }

    // Items Table Methods
    loadItemsTable(category) {
        const items = window.menuDataManager.getItemsByCategory(category);
        const tableBody = document.getElementById(`${category}TableBody`);
        
        if (items.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        <div>
                            <i class="fas fa-inbox"></i>
                            <h3>No ${category} items found</h3>
                            <p>Click "Add New ${category.charAt(0).toUpperCase() + category.slice(1)}" to get started</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = items.map(item => {
            const hasSubcategory = category === 'drinks';
            return `
                <tr data-item-id="${item.id}">
                    <td>
                        <img src="${item.image}" alt="${item.name}" class="table-image" 
                             onerror="this.src='data:image/svg+xml,<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"60\\" height=\\"60\\" viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"><rect x=\\"3\\" y=\\"3\\" width=\\"18\\" height=\\"18\\" rx=\\"2\\" ry=\\"2\\"/><circle cx=\\"9\\" cy=\\"9\\" r=\\"2\\"/><path d=\\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\\"/></svg>'">
                    </td>
                    <td>
                        <strong>${item.name}</strong>
                    </td>
                    <td class="table-price">${item.price} IQD</td>
                    ${hasSubcategory ? `<td>${this.getSubcategoryLabel(item.subcategory)}</td>` : ''}
                    <td>
                        <div style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" 
                             title="${item.description}">
                            ${item.description || 'No description'}
                        </div>
                    </td>
                    <td>
                        <div class="table-actions">
                            <button class="action-btn-small edit-btn" onclick="dashboard.editItem('${item.id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn-small delete-btn" onclick="dashboard.deleteItem('${item.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    getSubcategoryLabel(subcategory) {
        if (!subcategory) return '';
        const option = this.subcategoryOptions.drinks.find(opt => opt.value === subcategory);
        return option ? option.label : subcategory;
    }

    // Modal Methods
    showAddItemModal(category) {
        this.editingItem = null;
        document.getElementById('modalTitle').textContent = `Add New ${category.charAt(0).toUpperCase() + category.slice(1)}`;
        document.getElementById('itemCategory').value = category;
        
        // Setup subcategory options
        this.setupSubcategoryOptions(category);
        
        // Clear form
        this.clearItemForm();
        
        // Show modal
        document.getElementById('itemModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    showEditItemModal(item) {
        this.editingItem = item;
        document.getElementById('modalTitle').textContent = `Edit ${item.category.charAt(0).toUpperCase() + item.category.slice(1)}`;
        
        // Setup subcategory options
        this.setupSubcategoryOptions(item.category);
        
        // Fill form with item data
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemSubcategory').value = item.subcategory || '';
        document.getElementById('itemDescription').value = item.description || '';
        
        // Show image preview if available
        if (item.image) {
            this.showImagePreview(item.image);
        }
        
        // Show modal
        document.getElementById('itemModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    hideItemModal() {
        document.getElementById('itemModal').classList.remove('active');
        document.body.style.overflow = '';
        this.clearItemForm();
        this.editingItem = null;
    }

    setupSubcategoryOptions(category) {
        const subcategorySelect = document.getElementById('itemSubcategory');
        const subcategoryRow = document.getElementById('subcategoryRow');
        
        if (category === 'drinks') {
            subcategoryRow.style.display = 'grid';
            subcategorySelect.innerHTML = '<option value="">Select Subcategory</option>' +
                this.subcategoryOptions.drinks.map(option => 
                    `<option value="${option.value}">${option.label}</option>`
                ).join('');
        } else {
            subcategoryRow.style.display = 'none';
            subcategorySelect.innerHTML = '<option value="">N/A</option>';
        }
    }

    clearItemForm() {
        document.getElementById('itemForm').reset();
        document.getElementById('imagePreview').innerHTML = `
            <div class="image-placeholder">
                <i class="fas fa-image"></i>
                <p>No image selected</p>
            </div>
        `;
    }

    // Item CRUD Methods
    editItem(itemId) {
        const item = window.menuDataManager.getItemById(itemId);
        if (item) {
            this.showEditItemModal(item);
        } else {
            this.showToast('Error', 'Item not found', 'error');
        }
    }

    deleteItem(itemId) {
        const item = window.menuDataManager.getItemById(itemId);
        if (!item) {
            this.showToast('Error', 'Item not found', 'error');
            return;
        }

        this.showConfirmModal(
            'Delete Item',
            `Are you sure you want to delete "${item.name}"? This action cannot be undone.`,
            () => {
                const deleted = window.menuDataManager.deleteItem(itemId);
                if (deleted) {
                    this.showToast('Success', 'Item deleted successfully', 'success');
                    this.loadCurrentSection();
                    this.updateStats();
                    this.notifyMainWebsite();
                } else {
                    this.showToast('Error', 'Failed to delete item', 'error');
                }
            }
        );
    }

    saveItem(formData) {
        try {
            const itemData = {
                name: formData.get('name'),
                price: parseInt(formData.get('price')),
                category: formData.get('category'),
                subcategory: formData.get('subcategory') || null,
                description: formData.get('description') || '',
                image: this.getCurrentImageSrc()
            };

            // Validation
            if (!itemData.name.trim()) {
                this.showToast('Validation Error', 'Item name is required', 'error');
                return false;
            }

            if (itemData.price <= 0) {
                this.showToast('Validation Error', 'Price must be greater than 0', 'error');
                return false;
            }

            let result;
            if (this.editingItem) {
                // Update existing item
                result = window.menuDataManager.updateItem(this.editingItem.id, itemData);
                if (result) {
                    this.showToast('Success', 'Item updated successfully', 'success');
                }
            } else {
                // Add new item
                result = window.menuDataManager.addItem(itemData);
                if (result) {
                    this.showToast('Success', 'Item added successfully', 'success');
                }
            }

            if (result) {
                this.hideItemModal();
                this.loadCurrentSection();
                this.updateStats();
                this.notifyMainWebsite();
                return true;
            } else {
                this.showToast('Error', 'Failed to save item', 'error');
                return false;
            }
        } catch (error) {
            console.error('Error saving item:', error);
            this.showToast('Error', 'An error occurred while saving', 'error');
            return false;
        }
    }

    getCurrentImageSrc() {
        const preview = document.getElementById('imagePreview');
        const img = preview.querySelector('img');
        return img ? img.src : '';
    }

    // Image Upload Methods
    handleImageUpload(file) {
        if (!file) return;

        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            this.showToast('Invalid File', 'Please select a valid image file (JPEG, PNG, GIF, WebP)', 'error');
            return;
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            this.showToast('File Too Large', 'Image size must be less than 5MB', 'error');
            return;
        }

        // Read and display image
        const reader = new FileReader();
        reader.onload = (e) => {
            this.showImagePreview(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    showImagePreview(imageSrc) {
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = `<img src="${imageSrc}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover;">`;
    }

    // Search and Filter Methods
    searchItems(category, query) {
        const results = window.menuDataManager.searchItems(query, category);
        this.displaySearchResults(category, results);
    }

    filterBySubcategory(category, subcategory) {
        let items;
        if (subcategory) {
            items = window.menuDataManager.getItemsBySubcategory(category, subcategory);
        } else {
            items = window.menuDataManager.getItemsByCategory(category);
        }
        this.displayFilteredItems(category, items);
    }

    displaySearchResults(category, results) {
        this.displayFilteredItems(category, results);
    }

    displayFilteredItems(category, items) {
        const tableBody = document.getElementById(`${category}TableBody`);
        
        if (items.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        <div>
                            <i class="fas fa-search"></i>
                            <h3>No items found</h3>
                            <p>Try adjusting your search or filter criteria</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        // Use the same rendering logic as loadItemsTable
        const hasSubcategory = category === 'drinks';
        tableBody.innerHTML = items.map(item => `
            <tr data-item-id="${item.id}">
                <td>
                    <img src="${item.image}" alt="${item.name}" class="table-image" 
                         onerror="this.src='data:image/svg+xml,<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"60\\" height=\\"60\\" viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"><rect x=\\"3\\" y=\\"3\\" width=\\"18\\" height=\\"18\\" rx=\\"2\\" ry=\\"2\\"/><circle cx=\\"9\\" cy=\\"9\\" r=\\"2\\"/><path d=\\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\\"/></svg>'">
                </td>
                <td>
                    <strong>${item.name}</strong>
                </td>
                <td class="table-price">${item.price} IQD</td>
                ${hasSubcategory ? `<td>${this.getSubcategoryLabel(item.subcategory)}</td>` : ''}
                <td>
                    <div style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" 
                         title="${item.description}">
                        ${item.description || 'No description'}
                    </div>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn-small edit-btn" onclick="dashboard.editItem('${item.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn-small delete-btn" onclick="dashboard.deleteItem('${item.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Settings Methods
    loadSettings() {
        // Settings are already loaded in HTML, no additional loading needed
    }

    exportData() {
        try {
            window.menuDataManager.exportData();
            this.showToast('Success', 'Data exported successfully', 'success');
        } catch (error) {
            console.error('Export error:', error);
            this.showToast('Error', 'Failed to export data', 'error');
        }
    }

    async importData(file) {
        try {
            const importedData = await window.menuDataManager.importData(file);
            this.showToast('Success', 'Data imported successfully', 'success');
            this.loadCurrentSection();
            this.updateStats();
            this.notifyMainWebsite();
        } catch (error) {
            console.error('Import error:', error);
            this.showToast('Error', `Import failed: ${error.message}`, 'error');
        }
    }

    changePassword() {
        // For demo purposes, show a simple prompt
        const newPassword = prompt('Enter new password:');
        if (newPassword && newPassword.length >= 6) {
            this.defaultCredentials.password = newPassword;
            this.showToast('Success', 'Password changed successfully', 'success');
        } else if (newPassword !== null) {
            this.showToast('Error', 'Password must be at least 6 characters long', 'error');
        }
    }

    refreshCache() {
        // Clear any cached data and reload
        this.showToast('Success', 'Cache refreshed successfully', 'success');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }

    // UI Helper Methods
    showConfirmModal(title, message, onConfirm) {
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmMessage').textContent = message;
        
        const modal = document.getElementById('confirmModal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Setup confirmation handler
        const confirmBtn = document.getElementById('confirmOk');
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        newConfirmBtn.onclick = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            onConfirm();
        };
    }

    hideConfirmModal() {
        document.getElementById('confirmModal').classList.remove('active');
        document.body.style.overflow = '';
    }

    showToast(title, message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add click handler for close button
        toast.querySelector('.toast-close').onclick = () => {
            this.removeToast(toast);
        };

        toastContainer.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => this.removeToast(toast), 5000);
    }

    removeToast(toast) {
        if (toast && toast.parentNode) {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }
    }

    // Notify main website to refresh menu data
    notifyMainWebsite() {
        // Try to refresh menu data if main website is open in another tab/window
        try {
            // Store a flag in localStorage that main website can listen for
            localStorage.setItem('menu_data_updated', Date.now().toString());
            
            // If we can access the main window (same origin), refresh it directly
            if (window.opener && !window.opener.closed) {
                if (typeof window.opener.refreshMenuData === 'function') {
                    window.opener.refreshMenuData();
                }
            }
            
            // Broadcast message to other windows/tabs
            if (typeof BroadcastChannel !== 'undefined') {
                const channel = new BroadcastChannel('menu_updates');
                channel.postMessage({ type: 'menu_updated', timestamp: Date.now() });
                channel.close();
            }
        } catch (error) {
            console.log('Could not notify main website:', error);
        }
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            this.login(username, password);
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.switchSection(section);
            });
        });

        // Add item buttons
        document.querySelectorAll('.add-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                this.showAddItemModal(category);
            });
        });

        // Quick action buttons
        document.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-action');
                switch (action) {
                    case 'add-drink':
                        this.showAddItemModal('drinks');
                        break;
                    case 'add-dessert':
                        this.showAddItemModal('desserts');
                        break;
                    case 'add-hookah':
                        this.showAddItemModal('hookah');
                        break;
                    case 'export-data':
                        this.exportData();
                        break;
                }
            });
        });

        // Modal close buttons
        document.getElementById('modalClose').addEventListener('click', () => {
            this.hideItemModal();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.hideItemModal();
        });

        // Confirm modal buttons
        document.getElementById('confirmCancel').addEventListener('click', () => {
            this.hideConfirmModal();
        });

        // Item form submission
        document.getElementById('itemForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            this.saveItem(formData);
        });

        // Image upload
        document.getElementById('itemImage').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleImageUpload(file);
            }
        });

        // Search functionality
        ['drinks', 'desserts', 'hookah'].forEach(category => {
            const searchInput = document.getElementById(`${category}Search`);
            if (searchInput) {
                let searchTimeout;
                searchInput.addEventListener('input', (e) => {
                    clearTimeout(searchTimeout);
                    searchTimeout = setTimeout(() => {
                        const query = e.target.value.trim();
                        if (query) {
                            this.searchItems(category, query);
                        } else {
                            this.loadItemsTable(category);
                        }
                    }, 300);
                });
            }
        });

        // Subcategory filter for drinks
        const drinksSubcategorySelect = document.getElementById('drinksSubcategory');
        if (drinksSubcategorySelect) {
            drinksSubcategorySelect.addEventListener('change', (e) => {
                this.filterBySubcategory('drinks', e.target.value);
            });
        }

        // Settings buttons
        document.getElementById('exportDataBtn').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importDataBtn').addEventListener('click', () => {
            document.getElementById('importFileInput').click();
        });

        document.getElementById('importFileInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.importData(file);
                e.target.value = ''; // Reset file input
            }
        });

        document.getElementById('changePasswordBtn').addEventListener('click', () => {
            this.changePassword();
        });

        document.getElementById('refreshCacheBtn').addEventListener('click', () => {
            this.refreshCache();
        });

        // Close modals when clicking outside
        document.getElementById('itemModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.hideItemModal();
            }
        });

        document.getElementById('confirmModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.hideConfirmModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (document.getElementById('itemModal').classList.contains('active')) {
                    this.hideItemModal();
                }
                if (document.getElementById('confirmModal').classList.contains('active')) {
                    this.hideConfirmModal();
                }
            }
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new DashboardManager();
});