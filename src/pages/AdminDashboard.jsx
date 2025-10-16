import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";
import { 
  Coffee, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Settings,
  LogOut,
  Menu,
  Package,
  Upload,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "../components/ui";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui";
import { MenuItem, Category, CafeSettings } from "../entities";
import apiService from "../services/api";

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cafeSettings, setCafeSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("menu");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [userType, setUserType] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterAvailability, setFilterAvailability] = useState("all");
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Category form state
  const [categoryFormData, setCategoryFormData] = useState({
    name: "",
    display_name: "",
    emoji: "",
    color: "from-blue-500 to-purple-500",
    order_index: 0,
    is_active: true
  });

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    price: "",
    price_premium: "",
    has_dual_pricing: false,
    image_url: "",
    order_index: 0,
    is_available: true
  });

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('auth_token');
    const userType = localStorage.getItem('user_type');
    
    if (!token || !userType) {
      navigate(createPageUrl("AdminLogin"));
      return;
    }

    setUserType(userType);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    setLoading(true);
    setError("");
    
    try {
      console.log("=== AdminDashboard.loadData() START ===");
      
      const [menuData, categoriesData, settingsData] = await Promise.all([
        MenuItem.list(),
        Category.getCategories(),
        CafeSettings.getSettings()
      ]);

      console.log("Menu items loaded:", menuData.length);
      console.log("Categories loaded:", categoriesData.length);
      console.log("Settings loaded:", settingsData);

      setMenuItems(menuData);
      setCategories(categoriesData);
      setCafeSettings(settingsData);
      
      console.log("=== AdminDashboard.loadData() SUCCESS ===");
    } catch (error) {
      console.error("Failed to load data:", error);
      setError(error.message || "خطا در بارگذاری اطلاعات");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCategoryInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCategoryFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convert to base64 for storage in SQLite
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData(prev => ({
          ...prev,
          image_url: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = {
        ...formData,
        price: parseInt(formData.price),
        price_premium: formData.has_dual_pricing ? parseInt(formData.price_premium) : null,
        category_id: parseInt(formData.category_id)
      };

      if (editingItem) {
        const updatedItem = await editingItem.update(data);
        // Reload data to get complete item with category info
        await loadData();
      } else {
        const newItem = await MenuItem.create(data);
        // Reload data to get complete item with category info
        await loadData();
      }

      resetForm();
    } catch (error) {
      console.error("Failed to save menu item:", error);
      setError(error.message || "خطا در ذخیره آیتم");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category_id: item.category_id.toString(),
      price: item.price.toString(),
      price_premium: item.price_premium ? item.price_premium.toString() : "",
      has_dual_pricing: item.has_dual_pricing,
      image_url: item.image_url,
      order_index: item.order_index,
      is_available: item.is_available
    });
    setShowAddForm(true);
  };

  const handleDelete = async (item) => {
    if (!window.confirm("آیا از حذف این آیتم اطمینان دارید؟")) return;

    try {
      await item.delete();
      // Reload data after deletion
      await loadData();
    } catch (error) {
      console.error("Failed to delete menu item:", error);
      setError(error.message || "خطا در حذف آیتم");
    }
  };

  const toggleAvailability = async (item) => {
    try {
      const updatedData = { is_available: !item.is_available };
      await item.update(updatedData);
      // Reload data to ensure consistency
      await loadData();
    } catch (error) {
      console.error("Failed to toggle availability:", error);
      setError(error.message || "خطا در تغییر وضعیت");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category_id: "",
      price: "",
      price_premium: "",
      has_dual_pricing: false,
      image_url: "",
      order_index: 0,
      is_available: true
    });
    setEditingItem(null);
    setShowAddForm(false);
  };

  const resetCategoryForm = () => {
    setCategoryFormData({
      name: "",
      display_name: "",
      emoji: "",
      color: "from-blue-500 to-purple-500",
      order_index: 0,
      is_active: true
    });
    setEditingCategory(null);
    setShowCategoryForm(false);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (editingCategory) {
        await editingCategory.update(categoryFormData);
      } else {
        await Category.create(categoryFormData);
      }
      
      // Reload data to get updated categories
      await loadData();
      resetCategoryForm();
    } catch (error) {
      console.error("Failed to save category:", error);
      setError(error.message || "خطا در ذخیره دسته‌بندی");
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategoryFormData({
      name: category.name,
      display_name: category.display_name,
      emoji: category.emoji,
      color: category.color,
      order_index: category.order_index,
      is_active: category.is_active
    });
    setShowCategoryForm(true);
  };

  const handleDeleteCategory = async (category) => {
    if (!window.confirm("آیا از حذف این دسته‌بندی اطمینان دارید؟ تمام آیتم‌های این دسته حذف خواهند شد!")) return;

    try {
      await category.delete();
      // Reload data after deletion
      await loadData();
    } catch (error) {
      console.error("Failed to delete category:", error);
      setError(error.message || "خطا در حذف دسته‌بندی");
    }
  };

  const toggleCategoryStatus = async (category) => {
    try {
      const updatedData = { is_active: !category.is_active };
      await category.update(updatedData);
      // Reload data to ensure consistency
      await loadData();
    } catch (error) {
      console.error("Failed to toggle category status:", error);
      setError(error.message || "خطا در تغییر وضعیت دسته‌بندی");
    }
  };

  const handleLogout = () => {
    apiService.setToken(null);
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_info');
    navigate(createPageUrl("Menu"));
  };

  // Filter menu items
  const filteredItems = menuItems.filter(item => {
    const categoryMatch = filterCategory === "all" || item.category_id === parseInt(filterCategory);
    const availabilityMatch = filterAvailability === "all" || 
      (filterAvailability === "available" && item.is_available) ||
      (filterAvailability === "unavailable" && !item.is_available);
    return categoryMatch && availabilityMatch;
  });

  const groupedItems = categories.reduce((acc, category) => {
    const items = filteredItems.filter(item => item.category_id === category.id);
    if (items.length > 0) {
      acc.push({
        ...category,
        items: items
      });
    }
    return acc;
  }, []);

  if (loading && menuItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-700 text-lg">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-blue-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Coffee className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  پنل مدیریت
                </h1>
                <p className="text-slate-600 text-sm">
                  {cafeSettings.name || "کافه رست"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={() => navigate(createPageUrl("Menu"))}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                <Eye className="w-4 h-4 mr-2" />
                مشاهده منو
              </Button>
              <Button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
              >
                <LogOut className="w-4 h-4 mr-2" />
                خروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-white rounded-xl p-1 shadow-lg">
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === "menu"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Menu className="w-4 h-4 inline mr-2" />
            مدیریت منو
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === "categories"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Package className="w-4 h-4 inline mr-2" />
            دسته‌بندی‌ها
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === "settings"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Settings className="w-4 h-4 inline mr-2" />
            تنظیمات
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
            {error}
          </div>
        )}

        {/* Menu Management Tab */}
        {activeTab === "menu" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">کل آیتم‌ها</p>
                      <p className="text-2xl font-bold">{menuItems.length}</p>
                    </div>
                    <Menu className="w-8 h-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">موجود</p>
                      <p className="text-2xl font-bold">
                        {menuItems.filter(item => item.is_available).length}
                      </p>
                    </div>
                    <Eye className="w-8 h-8 text-green-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-100 text-sm">ناموجود</p>
                      <p className="text-2xl font-bold">
                        {menuItems.filter(item => !item.is_available).length}
                      </p>
                    </div>
                    <EyeOff className="w-8 h-8 text-red-200" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">دسته‌بندی‌ها</p>
                      <p className="text-2xl font-bold">{categories.length}</p>
                    </div>
                    <Package className="w-8 h-8 text-purple-200" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-slate-800">فیلترها</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      دسته‌بندی
                    </label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">همه دسته‌بندی‌ها</option>
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.emoji} {category.display_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      وضعیت موجودی
                    </label>
                    <select
                      value={filterAvailability}
                      onChange={(e) => setFilterAvailability(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">همه</option>
                      <option value="available">موجود</option>
                      <option value="unavailable">ناموجود</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Button
                      onClick={() => {
                        setFilterCategory("all");
                        setFilterAvailability("all");
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      پاک کردن فیلترها
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add/Edit Form */}
            <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-amber-800 flex items-center">
                    <Plus className="w-5 h-5 mr-2" />
                    {editingItem ? "ویرایش آیتم" : "افزودن آیتم جدید"}
                  </CardTitle>
                  <Button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className={`${showAddForm 
                      ? "bg-red-500 hover:bg-red-600" 
                      : "bg-amber-600 hover:bg-amber-700"
                    } text-white`}
                    size="sm"
                  >
                    {showAddForm ? "بستن" : "افزودن آیتم"}
                  </Button>
                </div>
              </CardHeader>
              {showAddForm && (
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-amber-700 mb-1">
                          نام آیتم
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="نام آیتم را وارد کنید"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-amber-700 mb-1">
                          دسته‌بندی
                        </label>
                        <select
                          name="category_id"
                          value={formData.category_id}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        >
                          <option value="">انتخاب دسته‌بندی</option>
                          {categories.map(category => (
                            <option key={category.id} value={category.id}>
                              {category.emoji} {category.display_name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-amber-700 mb-1">
                          قیمت قهوه 50-50 (تومان)
                        </label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          required
                          min="0"
                          className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="قیمت قهوه 50-50 را وارد کنید"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-amber-700 mb-1">
                          قیمت قهوه 80-20 عربیکا (تومان)
                        </label>
                        <input
                          type="number"
                          name="price_premium"
                          value={formData.price_premium}
                          onChange={handleInputChange}
                          min="0"
                          disabled={!formData.has_dual_pricing}
                          className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent disabled:bg-gray-100"
                          placeholder="قیمت قهوه 80-20 عربیکا را وارد کنید"
                        />
                      </div>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="has_dual_pricing"
                            checked={formData.has_dual_pricing}
                            onChange={handleInputChange}
                            className="mr-2 text-amber-600"
                          />
                          <span className="text-sm font-medium text-amber-700">
                            دو نوع قهوه (50-50 و 80-20 عربیکا)
                          </span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="is_available"
                            checked={formData.is_available}
                            onChange={handleInputChange}
                            className="mr-2 text-amber-600"
                          />
                          <span className="text-sm font-medium text-amber-700">
                            موجود است
                          </span>
                        </label>
                      </div>
                    </div>
                    
                    {/* Image Upload Section */}
                    <div className="space-y-4">
                      <label className="block text-sm font-medium text-amber-700">
                        تصویر محصول
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-amber-300 border-dashed rounded-lg cursor-pointer bg-amber-50 hover:bg-amber-100">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-2 text-amber-500" />
                              <p className="mb-2 text-sm text-amber-500">
                                <span className="font-semibold">کلیک کنید</span> یا فایل را بکشید
                              </p>
                              <p className="text-xs text-amber-500">PNG, JPG یا GIF</p>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <div>
                          <input
                            type="url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            placeholder="یا آدرس تصویر را وارد کنید"
                          />
                          {formData.image_url && (
                            <div className="mt-2">
                              <img 
                                src={formData.image_url} 
                                alt="پیش‌نمایش" 
                                className="w-20 h-20 object-cover rounded-lg border border-amber-200"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        type="submit"
                        disabled={loading}
                        className="bg-amber-600 hover:bg-amber-700 text-white"
                      >
                        {loading ? "در حال ذخیره..." : (editingItem ? "ویرایش" : "افزودن")}
                      </Button>
                      <Button
                        type="button"
                        onClick={resetForm}
                        variant="outline"
                      >
                        لغو
                      </Button>
                    </div>
                  </form>
                </CardContent>
              )}
            </Card>

            {/* Menu Items List */}
            <div className="space-y-6">
              {groupedItems.length > 0 ? (
                groupedItems.map((category) => (
                  <Card key={category.id} className="shadow-lg">
                    <CardHeader className={`bg-gradient-to-r ${category.color} text-white rounded-t-lg`}>
                      <CardTitle className="flex items-center">
                        <span className="text-2xl mr-2">{category.emoji}</span>
                        {category.display_name}
                        <span className="mr-2 text-sm font-normal opacity-90">
                          ({category.items.length} آیتم)
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {category.items.map((item) => (
                          <div
                            key={item.id}
                            className={`border rounded-xl p-4 transition-all duration-200 hover:shadow-lg ${
                              item.is_available 
                                ? "border-green-200 bg-green-50" 
                                : "border-red-200 bg-red-50"
                            }`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <h3 className="font-medium text-slate-800 mb-1">{item.name}</h3>
                                <div className="text-sm text-slate-600 mb-2">
                                  {item.getFormattedPrice()}
                                </div>
                                {item.image_url && (
                                  <div className="mb-2">
                                    <img 
                                      src={item.image_url} 
                                      alt={item.name}
                                      className="w-16 h-16 object-cover rounded-lg border"
                                      onError={(e) => {
                                        e.target.style.display = 'none';
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col space-y-1">
                                <Button
                                  onClick={() => toggleAvailability(item)}
                                  size="sm"
                                  className={`${item.is_available 
                                    ? "bg-green-500 hover:bg-green-600" 
                                    : "bg-red-500 hover:bg-red-600"
                                  } text-white`}
                                >
                                  {item.is_available ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                                </Button>
                                <Button
                                  onClick={() => handleEdit(item)}
                                  size="sm"
                                  variant="outline"
                                  className="text-blue-600 border-blue-300 hover:bg-blue-50"
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button
                                  onClick={() => handleDelete(item)}
                                  size="sm"
                                  variant="outline"
                                  className="text-red-600 border-red-300 hover:bg-red-50"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                item.is_available 
                                  ? "bg-green-100 text-green-700" 
                                  : "bg-red-100 text-red-700"
                              }`}>
                                {item.is_available ? "موجود" : "ناموجود"}
                              </span>
                              <span className="text-xs text-slate-500">
                                ID: {item.id}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="shadow-lg">
                  <CardContent className="p-12 text-center">
                    <ImageIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-slate-600 mb-2">
                      آیتمی یافت نشد
                    </h3>
                    <p className="text-slate-500">
                      با فیلترهای انتخاب شده آیتمی موجود نیست
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Categories Management Tab */}
        {activeTab === "categories" && (
          <div className="space-y-6">
            {/* Add/Edit Category Form */}
            {userType === "main" && (
              <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-purple-800 flex items-center">
                      <Plus className="w-5 h-5 mr-2" />
                      {editingCategory ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی جدید"}
                    </CardTitle>
                    <Button
                      onClick={() => setShowCategoryForm(!showCategoryForm)}
                      className={`${showCategoryForm 
                        ? "bg-red-500 hover:bg-red-600" 
                        : "bg-purple-600 hover:bg-purple-700"
                      } text-white`}
                      size="sm"
                    >
                      {showCategoryForm ? "بستن" : "افزودن دسته‌بندی"}
                    </Button>
                  </div>
                </CardHeader>
                {showCategoryForm && (
                  <CardContent>
                    <form onSubmit={handleCategorySubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-purple-700 mb-1">
                            نام انگلیسی (برای API)
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={categoryFormData.name}
                            onChange={handleCategoryInputChange}
                            required
                            className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="مثال: coffee, tea, cake"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-purple-700 mb-1">
                            نام نمایشی (فارسی)
                          </label>
                          <input
                            type="text"
                            name="display_name"
                            value={categoryFormData.display_name}
                            onChange={handleCategoryInputChange}
                            required
                            className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="مثال: قهوه، چای، کیک"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-purple-700 mb-1">
                            ایموجی
                          </label>
                          <input
                            type="text"
                            name="emoji"
                            value={categoryFormData.emoji}
                            onChange={handleCategoryInputChange}
                            required
                            className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-2xl text-center"
                            placeholder="☕"
                            maxLength="2"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-purple-700 mb-1">
                            ترتیب نمایش
                          </label>
                          <input
                            type="number"
                            name="order_index"
                            value={categoryFormData.order_index}
                            onChange={handleCategoryInputChange}
                            min="0"
                            className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-purple-700 mb-2">
                          رنگ گرادیانت
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {[
                            { name: "آبی-بنفش", value: "from-blue-500 to-purple-500" },
                            { name: "سبز-آبی", value: "from-green-500 to-blue-500" },
                            { name: "صورتی-قرمز", value: "from-pink-500 to-red-500" },
                            { name: "نارنجی-زرد", value: "from-orange-500 to-yellow-500" },
                            { name: "بنفش-صورتی", value: "from-purple-500 to-pink-500" },
                            { name: "سبز-لایم", value: "from-green-500 to-lime-500" },
                            { name: "قرمز-نارنجی", value: "from-red-500 to-orange-500" },
                            { name: "آبی-سبز", value: "from-blue-500 to-teal-500" }
                          ].map((color) => (
                            <label key={color.value} className="cursor-pointer">
                              <input
                                type="radio"
                                name="color"
                                value={color.value}
                                checked={categoryFormData.color === color.value}
                                onChange={handleCategoryInputChange}
                                className="sr-only"
                              />
                              <div className={`p-3 rounded-lg text-center text-white text-xs font-medium transition-all duration-200 ${
                                categoryFormData.color === color.value 
                                  ? `bg-gradient-to-r ${color.value} ring-2 ring-purple-500 ring-offset-2` 
                                  : `bg-gradient-to-r ${color.value} opacity-70 hover:opacity-100`
                              }`}>
                                {color.name}
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="is_active"
                          checked={categoryFormData.is_active}
                          onChange={handleCategoryInputChange}
                          className="mr-2 text-purple-600"
                        />
                        <label className="text-sm font-medium text-purple-700">
                          فعال است
                        </label>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          type="submit"
                          disabled={loading}
                          className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          {loading ? "در حال ذخیره..." : (editingCategory ? "ویرایش" : "افزودن")}
                        </Button>
                        <Button
                          type="button"
                          onClick={resetCategoryForm}
                          variant="outline"
                        >
                          لغو
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                )}
              </Card>
            )}

            {/* Categories List */}
            <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-purple-800 flex items-center">
                  <Package className="w-6 h-6 mr-2" />
                  مدیریت دسته‌بندی‌ها
                  <span className="mr-2 text-sm font-normal text-purple-600">
                    ({categories.length} دسته‌بندی)
                  </span>
                </CardTitle>
                <p className="text-purple-600 text-sm">
                  {userType === "main" 
                    ? "شما می‌توانید دسته‌بندی‌ها را مدیریت کنید" 
                    : "مشاهده دسته‌بندی‌های موجود"
                  }
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className={`relative overflow-hidden rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg bg-gradient-to-br ${category.color} text-white`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-3xl">{category.emoji}</span>
                        <div className="flex items-center space-x-1">
                          <span className={`w-3 h-3 rounded-full ${
                            category.is_active ? "bg-green-400" : "bg-red-400"
                          }`}></span>
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-lg mb-1">{category.display_name}</h3>
                      <p className="text-sm opacity-90 mb-3">{category.name}</p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          category.is_active 
                            ? "bg-white/20 text-white" 
                            : "bg-black/20 text-white"
                        }`}>
                          {category.is_active ? "فعال" : "غیرفعال"}
                        </span>
                        <span className="text-xs opacity-75">
                          ترتیب: {category.order_index}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      {userType === "main" && (
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-1">
                            <Button
                              onClick={() => toggleCategoryStatus(category)}
                              size="sm"
                              className={`${category.is_active 
                                ? "bg-red-500/80 hover:bg-red-600/80" 
                                : "bg-green-500/80 hover:bg-green-600/80"
                              } text-white border-0`}
                            >
                              {category.is_active ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                            </Button>
                            <Button
                              onClick={() => handleEditCategory(category)}
                              size="sm"
                              className="bg-white/20 hover:bg-white/30 text-white border-0"
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button
                              onClick={() => handleDeleteCategory(category)}
                              size="sm"
                              className="bg-red-500/80 hover:bg-red-600/80 text-white border-0"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                          <span className="text-xs opacity-75">
                            ID: {category.id}
                          </span>
                        </div>
                      )}
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                      <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-white/10 rounded-full"></div>
                    </div>
                  ))}
                </div>
                
                {categories.length === 0 && (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-purple-600 mb-2">
                      دسته‌بندی‌ای موجود نیست
                    </h3>
                    <p className="text-purple-500">
                      {userType === "main" 
                        ? "برای شروع، اولین دسته‌بندی را اضافه کنید"
                        : "هنوز دسته‌بندی‌ای تعریف نشده است"
                      }
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-slate-800">تنظیمات فروشگاه</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      نام فروشگاه
                    </label>
                    <input
                      type="text"
                      value={cafeSettings.name || ""}
                      readOnly
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      موقعیت
                    </label>
                    <input
                      type="text"
                      value={cafeSettings.location || ""}
                      readOnly
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      تلفن
                    </label>
                    <input
                      type="text"
                      value={cafeSettings.phone || ""}
                      readOnly
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-gray-50"
                    />
                  </div>
                  <p className="text-sm text-slate-600">
                    برای تغییر تنظیمات، با ادمین اصلی تماس بگیرید.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}