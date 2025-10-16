// Mock API Service for Coffee Shop Platform
// This replaces the Go backend with localStorage-based mock API

import mockDB from '../data/mockDatabase';

class MockApiService {
  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  // Simulate API delay
  async delay(ms = 100) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Validate authentication
  validateAuth() {
    if (!this.token) {
      throw new Error('Authorization header required');
    }
    
    try {
      return mockDB.validateToken(this.token);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  // Auth endpoints
  async loginMainAdmin(credentials) {
    await this.delay();
    try {
      const result = mockDB.authenticateAdmin(credentials.username, credentials.password, 'main');
      return result;
    } catch (error) {
      throw new Error('Invalid credentials');
    }
  }

  async loginShopAdmin(credentials) {
    await this.delay();
    try {
      const result = mockDB.authenticateAdmin(credentials.username, credentials.password, 'shop');
      return result;
    } catch (error) {
      throw new Error('Invalid credentials');
    }
  }

  // Public endpoints
  async getPublicCategories() {
    await this.delay();
    return mockDB.getCategories();
  }

  async getPublicMenu() {
    await this.delay();
    return mockDB.getPublicMenuItems();
  }

  async getPublicShopSettings() {
    await this.delay();
    return mockDB.getCafeSettings();
  }

  // Category management (main admin only)
  async getAllCategories() {
    await this.delay();
    const user = this.validateAuth();
    if (user.type !== 'main') {
      throw new Error('Access denied');
    }
    return mockDB.getAllCategories();
  }

  async createCategory(data) {
    await this.delay();
    const user = this.validateAuth();
    if (user.type !== 'main') {
      throw new Error('Access denied');
    }
    return mockDB.createCategory(data);
  }

  async getCategory(id) {
    await this.delay();
    const user = this.validateAuth();
    if (user.type !== 'main') {
      throw new Error('Access denied');
    }
    const categories = mockDB.getAllCategories();
    const category = categories.find(cat => cat.id === parseInt(id));
    if (!category) {
      throw new Error('Category not found');
    }
    return category;
  }

  async updateCategory(id, data) {
    await this.delay();
    const user = this.validateAuth();
    if (user.type !== 'main') {
      throw new Error('Access denied');
    }
    return mockDB.updateCategory(parseInt(id), data);
  }

  async deleteCategory(id) {
    await this.delay();
    const user = this.validateAuth();
    if (user.type !== 'main') {
      throw new Error('Access denied');
    }
    return mockDB.deleteCategory(parseInt(id));
  }

  // Shop admin endpoints
  async getCategories() {
    await this.delay();
    this.validateAuth();
    return mockDB.getCategories();
  }

  async getMenuItems() {
    await this.delay();
    this.validateAuth();
    return mockDB.getMenuItems();
  }

  async createMenuItem(data) {
    await this.delay();
    this.validateAuth();
    const result = mockDB.createMenuItem(data);
    return { message: "Menu item created successfully", data: result };
  }

  async getMenuItem(id) {
    await this.delay();
    this.validateAuth();
    const menuItems = mockDB.getMenuItems();
    const item = menuItems.find(item => item.id === parseInt(id));
    if (!item) {
      throw new Error('Menu item not found');
    }
    return item;
  }

  async updateMenuItem(id, data) {
    await this.delay();
    this.validateAuth();
    const result = mockDB.updateMenuItem(parseInt(id), data);
    return { message: "Menu item updated successfully", data: result };
  }

  async deleteMenuItem(id) {
    await this.delay();
    this.validateAuth();
    mockDB.deleteMenuItem(parseInt(id));
    return { message: "Menu item deleted successfully" };
  }

  async getShopSettings() {
    await this.delay();
    this.validateAuth();
    return mockDB.getCafeSettings();
  }

  async updateShopSettings(data) {
    await this.delay();
    this.validateAuth();
    const result = mockDB.updateCafeSettings(data);
    return { message: "Settings updated successfully", data: result };
  }

  // Health check
  async getHealth() {
    await this.delay(50);
    return { status: "ok" };
  }
}

// Export singleton instance
export const mockApiService = new MockApiService();
export default mockApiService;