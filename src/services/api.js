// API Configuration
import mockApiService from './mockApiService';

// Use mock API service for standalone React app
const USE_MOCK_API = true;

class ApiService {
  constructor() {
    this.mockService = mockApiService;
  }

  setToken(token) {
    if (USE_MOCK_API) {
      return this.mockService.setToken(token);
    }
  }

  // Route all API calls through mock service
  async callMockMethod(methodName, ...args) {
    if (USE_MOCK_API) {
      return await this.mockService[methodName](...args);
    }
    throw new Error('Mock API is disabled');
  }

  // Auth endpoints
  async loginMainAdmin(credentials) {
    return this.callMockMethod('loginMainAdmin', credentials);
  }

  async loginShopAdmin(credentials) {
    return this.callMockMethod('loginShopAdmin', credentials);
  }

  // Public endpoints
  async getPublicCategories() {
    return this.callMockMethod('getPublicCategories');
  }

  async getPublicMenu() {
    return this.callMockMethod('getPublicMenu');
  }

  async getPublicShopSettings() {
    return this.callMockMethod('getPublicShopSettings');
  }

  // Main admin endpoints (not implemented in mock - can be added later)
  async getTenants() {
    throw new Error('Not implemented in standalone version');
  }

  async createTenant(data) {
    throw new Error('Not implemented in standalone version');
  }

  async getTenant(id) {
    throw new Error('Not implemented in standalone version');
  }

  async updateTenant(id, data) {
    throw new Error('Not implemented in standalone version');
  }

  async deleteTenant(id) {
    throw new Error('Not implemented in standalone version');
  }

  async getCoffeeShops(tenantId) {
    throw new Error('Not implemented in standalone version');
  }

  async createCoffeeShop(tenantId, data) {
    throw new Error('Not implemented in standalone version');
  }

  async getCoffeeShop(id) {
    throw new Error('Not implemented in standalone version');
  }

  async updateCoffeeShop(id, data) {
    throw new Error('Not implemented in standalone version');
  }

  async deleteCoffeeShop(id) {
    throw new Error('Not implemented in standalone version');
  }

  async createShopAdmin(shopId, data) {
    throw new Error('Not implemented in standalone version');
  }

  // Category management (main admin only)
  async getAllCategories() {
    return this.callMockMethod('getAllCategories');
  }

  async createCategory(data) {
    return this.callMockMethod('createCategory', data);
  }

  async getCategory(id) {
    return this.callMockMethod('getCategory', id);
  }

  async updateCategory(id, data) {
    return this.callMockMethod('updateCategory', id, data);
  }

  async deleteCategory(id) {
    return this.callMockMethod('deleteCategory', id);
  }

  // Shop admin endpoints
  async getCategories() {
    return this.callMockMethod('getCategories');
  }

  async getMenuItems() {
    return this.callMockMethod('getMenuItems');
  }

  async createMenuItem(data) {
    return this.callMockMethod('createMenuItem', data);
  }

  async getMenuItem(id) {
    return this.callMockMethod('getMenuItem', id);
  }

  async updateMenuItem(id, data) {
    return this.callMockMethod('updateMenuItem', id, data);
  }

  async deleteMenuItem(id) {
    return this.callMockMethod('deleteMenuItem', id);
  }

  async getShopSettings() {
    return this.callMockMethod('getShopSettings');
  }

  async updateShopSettings(data) {
    return this.callMockMethod('updateShopSettings', data);
  }
}

// Create and export a singleton instance
export const apiService = new ApiService();
export default apiService;
