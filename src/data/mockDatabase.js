// Mock Database for Coffee Shop Platform
// This replaces the SQLite database with localStorage

class MockDatabase {
  constructor() {
    this.initializeData();
  }

  // Initialize default data if not exists
  initializeData() {
    if (!localStorage.getItem('coffee_shop_initialized')) {
      this.seedDatabase();
      localStorage.setItem('coffee_shop_initialized', 'true');
    }
  }

  // Seed database with sample data
  seedDatabase() {
    console.log('🌱 Seeding mock database...');

    // Categories
    const categories = [
      {
        id: 1,
        name: "coffee",
        display_name: "قهوه",
        emoji: "☕",
        color: "from-amber-400 to-orange-500",
        order_index: 1,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        name: "shake",
        display_name: "شیک",
        emoji: "🥤",
        color: "from-pink-400 to-rose-500",
        order_index: 2,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        name: "cold_bar",
        display_name: "بار سرد",
        emoji: "🧊",
        color: "from-sky-400 to-blue-500",
        order_index: 3,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        name: "hot_bar",
        display_name: "بار گرم",
        emoji: "🔥",
        color: "from-red-500 to-orange-500",
        order_index: 4,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        name: "tea",
        display_name: "چای",
        emoji: "🍃",
        color: "from-lime-400 to-green-500",
        order_index: 5,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 6,
        name: "cake",
        display_name: "کیک",
        emoji: "🍰",
        color: "from-fuchsia-500 to-pink-600",
        order_index: 6,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        name: "food",
        display_name: "غذا",
        emoji: "🍽️",
        color: "from-indigo-400 to-purple-500",
        order_index: 7,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 8,
        name: "breakfast",
        display_name: "صبحانه",
        emoji: "🌅",
        color: "from-yellow-400 to-amber-500",
        order_index: 8,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    // Menu Items
    const menuItems = [
      // Coffee items
      {
        id: 1,
        category_id: 1,
        name: "اسپرسو لاین (قهوه 80/20 عربیکا)",
        price: 40000,
        price_premium: 50000,
        has_dual_pricing: true,
        image_url: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        category_id: 1,
        name: "آیس آمریکانو (قهوه 50/50 عربیکا)",
        price: 42000,
        price_premium: 52000,
        has_dual_pricing: true,
        image_url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        category_id: 1,
        name: "کاپوچینو (قهوه 80/20 عربیکا)",
        price: 45000,
        price_premium: 55000,
        has_dual_pricing: true,
        image_url: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
        order_index: 3,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        category_id: 1,
        name: "لته (قهوه 50/50 عربیکا)",
        price: 48000,
        price_premium: 58000,
        has_dual_pricing: true,
        image_url: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&h=300&fit=crop",
        order_index: 4,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        category_id: 1,
        name: "موکا (قهوه 80/20 عربیکا)",
        price: 52000,
        price_premium: 62000,
        has_dual_pricing: true,
        image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
        order_index: 5,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },

      // Shake items
      {
        id: 6,
        category_id: 2,
        name: "شیک نوتلا",
        price: 65000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        category_id: 2,
        name: "شیک بادام",
        price: 60000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1553787434-6f0acf7b8d25?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 8,
        category_id: 2,
        name: "شیک لوتوس",
        price: 70000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
        order_index: 3,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },

      // Cold Bar items
      {
        id: 9,
        category_id: 3,
        name: "لیموناد نعناع",
        price: 40000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 10,
        category_id: 3,
        name: "موهیتو",
        price: 50000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },

      // Hot Bar items
      {
        id: 11,
        category_id: 4,
        name: "هات چاکلت",
        price: 55000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1542990253-0b8be9146e7d?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 12,
        category_id: 4,
        name: "شیر شکلات",
        price: 50000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },

      // Tea items
      {
        id: 13,
        category_id: 5,
        name: "چای ساده",
        price: 25000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 14,
        category_id: 5,
        name: "چای ماسالا",
        price: 40000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },

      // Cake items
      {
        id: 15,
        category_id: 6,
        name: "چیز کیک",
        price: 85000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
        order_index: 1,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 16,
        category_id: 6,
        name: "کیک شکلاتی",
        price: 95000,
        price_premium: null,
        has_dual_pricing: false,
        image_url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        order_index: 2,
        is_available: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    // Cafe Settings
    const cafeSettings = {
      id: 1,
      name: "کافه رست",
      location: "تهران، خیابان ولیعصر",
      phone: "021-12345678",
      instagram_url: "https://instagram.com/cafe_rest",
      logo_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop",
      hero_image_url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop",
      description: "بهترین قهوه و غذاهای خوشمزه در قلب تهران",
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Admins
    const admins = {
      main: {
        id: 1,
        username: "admin",
        password: "admin123", // In real app, this should be hashed
        type: "main",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      shop: {
        id: 2,
        username: "shopadmin",
        password: "shop123", // In real app, this should be hashed
        type: "shop",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    };

    // Save to localStorage
    localStorage.setItem('categories', JSON.stringify(categories));
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    localStorage.setItem('cafeSettings', JSON.stringify(cafeSettings));
    localStorage.setItem('admins', JSON.stringify(admins));

    console.log('✅ Mock database seeded successfully!');
  }

  // Helper methods
  getNextId(tableName) {
    const items = this.getTable(tableName);
    return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
  }

  getTable(tableName) {
    const data = localStorage.getItem(tableName);
    return data ? JSON.parse(data) : [];
  }

  saveTable(tableName, data) {
    localStorage.setItem(tableName, JSON.stringify(data));
  }

  // Categories
  getCategories() {
    return this.getTable('categories').filter(cat => cat.is_active);
  }

  getAllCategories() {
    return this.getTable('categories');
  }

  createCategory(data) {
    const categories = this.getTable('categories');
    const newCategory = {
      id: this.getNextId('categories'),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    categories.push(newCategory);
    this.saveTable('categories', categories);
    return newCategory;
  }

  updateCategory(id, data) {
    const categories = this.getTable('categories');
    const index = categories.findIndex(cat => cat.id === id);
    if (index !== -1) {
      categories[index] = {
        ...categories[index],
        ...data,
        updated_at: new Date().toISOString()
      };
      this.saveTable('categories', categories);
      return categories[index];
    }
    throw new Error('Category not found');
  }

  deleteCategory(id) {
    const categories = this.getTable('categories');
    const filteredCategories = categories.filter(cat => cat.id !== id);
    this.saveTable('categories', filteredCategories);
    
    // Also remove menu items of this category
    const menuItems = this.getTable('menuItems');
    const filteredMenuItems = menuItems.filter(item => item.category_id !== id);
    this.saveTable('menuItems', filteredMenuItems);
    
    return true;
  }

  // Menu Items
  getMenuItems() {
    const menuItems = this.getTable('menuItems');
    const categories = this.getTable('categories');
    
    return menuItems.map(item => ({
      ...item,
      category: categories.find(cat => cat.id === item.category_id) || {}
    }));
  }

  getPublicMenuItems() {
    return this.getMenuItems().filter(item => item.is_available);
  }

  createMenuItem(data) {
    const menuItems = this.getTable('menuItems');
    const newItem = {
      id: this.getNextId('menuItems'),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    menuItems.push(newItem);
    this.saveTable('menuItems', menuItems);
    return newItem;
  }

  updateMenuItem(id, data) {
    const menuItems = this.getTable('menuItems');
    const index = menuItems.findIndex(item => item.id === id);
    if (index !== -1) {
      menuItems[index] = {
        ...menuItems[index],
        ...data,
        updated_at: new Date().toISOString()
      };
      this.saveTable('menuItems', menuItems);
      return menuItems[index];
    }
    throw new Error('Menu item not found');
  }

  deleteMenuItem(id) {
    const menuItems = this.getTable('menuItems');
    const filteredItems = menuItems.filter(item => item.id !== id);
    this.saveTable('menuItems', filteredItems);
    return true;
  }

  // Cafe Settings
  getCafeSettings() {
    const settings = localStorage.getItem('cafeSettings');
    return settings ? JSON.parse(settings) : {};
  }

  updateCafeSettings(data) {
    const currentSettings = this.getCafeSettings();
    const updatedSettings = {
      ...currentSettings,
      ...data,
      updated_at: new Date().toISOString()
    };
    localStorage.setItem('cafeSettings', JSON.stringify(updatedSettings));
    return updatedSettings;
  }

  // Authentication
  authenticateAdmin(username, password, type) {
    const admins = JSON.parse(localStorage.getItem('admins') || '{}');
    const admin = Object.values(admins).find(
      admin => admin.username === username && admin.password === password && admin.type === type
    );
    
    if (admin) {
      // Generate a simple token (in real app, use proper JWT)
      const token = btoa(JSON.stringify({
        id: admin.id,
        username: admin.username,
        type: admin.type,
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      }));
      
      return {
        token,
        user: {
          id: admin.id,
          username: admin.username,
          type: admin.type
        }
      };
    }
    
    throw new Error('Invalid credentials');
  }

  // Validate token
  validateToken(token) {
    try {
      const decoded = JSON.parse(atob(token));
      if (decoded.exp > Date.now()) {
        return decoded;
      }
    } catch (e) {
      // Invalid token
    }
    throw new Error('Invalid or expired token');
  }
}

// Export singleton instance
export const mockDB = new MockDatabase();
export default mockDB;