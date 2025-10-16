import { useState, useEffect } from "react";
import { MenuItem, CafeSettings, Category } from "../entities";
import { createPageUrl, formatPrice } from "../utils";
import { 
  Coffee, 
  MapPin, 
  Instagram, 
  Phone, 
  Settings, 
  Star, 
  Sparkles,
  Crown,
  Heart,
  Clock,
  Award,
  Zap
} from "lucide-react";
import { Card, CardContent } from "../components/ui";
import { Badge } from "../components/ui";
import { Button } from "../components/ui";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cafeSettings, setCafeSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAdminButton, setShowAdminButton] = useState(false);
  const [secretCode, setSecretCode] = useState("");

  useEffect(() => {
    loadData();
    
    // Listen for secret key combination
    const handleKeyPress = (e) => {
      setSecretCode(prev => {
        const newCode = (prev + e.key).slice(-6); // Keep last 6 characters
        if (newCode === "admin1") {
          setShowAdminButton(true);
          // Hide after 10 seconds
          setTimeout(() => setShowAdminButton(false), 10000);
        }
        return newCode;
      });
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("=== Menu.loadData() START ===");
      
      const [categoriesData, menuData, settingsData] = await Promise.all([
        Category.getPublicCategories(),
        MenuItem.getPublicMenu(),
        CafeSettings.getPublicSettings()
      ]);

      console.log("Categories loaded:", categoriesData.length);
      console.log("Menu items loaded:", menuData.length);
      console.log("Settings loaded:", settingsData);

      setCategories(categoriesData);
      setMenuItems(menuData);
      setCafeSettings(settingsData);
      
      console.log("=== Menu.loadData() SUCCESS ===");
    } catch (error) {
      console.error("Failed to load data:", error);
      setError(error.message || "Failed to load menu data");
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = selectedCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category_id === selectedCategory);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900 flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="w-20 h-20 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto mb-6"></div>
            <Sparkles className="w-8 h-8 text-emerald-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">
            در حال بارگذاری منو
          </h2>
          <p className="text-slate-400">لطفاً صبر کنید...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex items-center justify-center">
        <motion.div 
          className="text-center max-w-md mx-auto p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-red-400 text-6xl mb-6">⚠️</div>
          <h2 className="text-3xl font-bold text-white mb-4">خطا در بارگذاری</h2>
          <p className="text-slate-300 mb-6">{error}</p>
          <Button 
            onClick={loadData}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            تلاش مجدد
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/2 w-80 h-80 bg-green-500/15 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/4 right-1/4 w-60 h-60 bg-lime-500/10 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>

      {/* Hero Header */}
      <motion.div 
        className="relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Hero Background */}
        <div className="relative h-[80vh] flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/60 via-teal-900/80 to-green-900/90"></div>
          
          {/* Hero Image */}
          {cafeSettings?.hero_image_url && (
            <motion.div 
              className="absolute inset-0"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              <img 
                src={cafeSettings.hero_image_url} 
                alt="Cafe Background"
                className="w-full h-full object-cover opacity-30"
              />
            </motion.div>
          )}

          {/* Hero Content */}
          <motion.div 
            className="relative z-10 text-center px-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Logo */}
            {cafeSettings?.logo_url && (
              <motion.div 
                className="mb-8"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.5, type: "spring" }}
              >
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <img 
                    src={cafeSettings.logo_url} 
                    alt="لوگو کافه" 
                    className="relative h-32 w-32 mx-auto rounded-full border-4 border-white/20 shadow-2xl"
                  />
                </div>
              </motion.div>
            )}

            {/* Cafe Name */}
            <motion.h1 
              className="text-6xl md:text-8xl font-black mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 bg-clip-text text-transparent drop-shadow-2xl">
                {cafeSettings?.name || "کافه رست"}
              </span>
            </motion.h1>

            {/* Description */}
            {cafeSettings?.description && (
              <motion.p 
                className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {cafeSettings.description}
              </motion.p>
            )}

            {/* Contact Info */}
            <motion.div 
              className="flex flex-wrap items-center justify-center gap-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {cafeSettings?.location && (
                <div className="flex items-center gap-2 text-slate-300 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span>{cafeSettings.location}</span>
                </div>
              )}
              {cafeSettings?.phone && (
                <a
                  href={`tel:${cafeSettings.phone}`}
                  className="flex items-center gap-2 text-slate-300 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20 transition-all duration-300 group"
                >
                  <Phone className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>{cafeSettings.phone}</span>
                </a>
              )}
              {cafeSettings?.instagram_url && (
                <a
                  href={cafeSettings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20 transition-all duration-300 group"
                >
                  <Instagram className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>اینستاگرام</span>
                </a>
              )}
            </motion.div>

            {/* Secret Admin Button */}
            {showAdminButton && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
                <Button
                  onClick={() => window.location.href = createPageUrl("AdminLogin")}
                  className="relative bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group border-2 border-white/20"
                >
                  <Settings className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
                  🔐 پنل مدیریت
                </Button>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs text-white/70 whitespace-nowrap">
                  کد مخفی فعال شد!
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Category Filter */}
      <motion.div 
        className="relative z-10 container mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">
            منوی ویژه ما
          </h2>
          <p className="text-slate-400 text-lg">بهترین طعم‌ها را تجربه کنید</p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          <motion.button
            onClick={() => setSelectedCategory("all")}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25"
                : "bg-white/10 backdrop-blur-sm text-slate-300 hover:bg-white/20 border border-white/20"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Crown className="w-5 h-5 inline mr-2" />
            همه
          </motion.button>
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : "bg-white/10 backdrop-blur-sm text-slate-300 hover:bg-white/20 border border-white/20"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg mr-2">{category.emoji}</span>
              {category.display_name}
            </motion.button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          {groupedItems.length > 0 ? (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-16"
            >
              {groupedItems.map((category, categoryIndex) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                >
                  {/* Category Header */}
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-4 mb-4">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.color} shadow-lg`}>
                        <span className="text-3xl">{category.emoji}</span>
                      </div>
                      <div className="text-right">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                          {category.display_name}
                        </h3>
                        <p className="text-slate-400">
                          {category.items.length} آیتم ویژه
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: itemIndex * 0.1,
                          type: "spring",
                          stiffness: 100
                        }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="group"
                      >
                        <Card className="overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:border-emerald-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 h-full">
                          {/* Image */}
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={item.image_url || `https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop&crop=center`}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop&crop=center";
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            
                            {/* Availability Badge */}
                            <div className="absolute top-4 right-4">
                              {item.is_available ? (
                                <Badge className="bg-green-500/90 text-white border-0 backdrop-blur-sm">
                                  <Zap className="w-3 h-3 mr-1" />
                                  موجود
                                </Badge>
                              ) : (
                                <Badge className="bg-red-500/90 text-white border-0 backdrop-blur-sm">
                                  <Clock className="w-3 h-3 mr-1" />
                                  ناموجود
                                </Badge>
                              )}
                            </div>

                            {/* Premium Badge */}
                            {item.has_dual_pricing && (
                              <div className="absolute top-4 left-4">
                                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 backdrop-blur-sm">
                                  <Crown className="w-3 h-3 mr-1" />
                                  پریمیوم
                                </Badge>
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <CardContent className="p-6">
                            <div className="mb-4">
                              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                                {item.name}
                              </h4>
                              
                              {/* Rating */}
                              <div className="flex items-center gap-1 mb-3">
                                {Array(5).fill(0).map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                                <span className="text-slate-400 text-sm mr-2">(4.8)</span>
                              </div>
                            </div>

                            {/* Pricing */}
                            <div className="space-y-2">
                              {item.has_dual_pricing ? (
                                <div className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-400 text-sm flex items-center gap-1">
                                      ☕ قهوه 50-50
                                    </span>
                                    <span className="text-lg font-bold text-emerald-300">
                                      {formatPrice(item.price)} تومان
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-400 text-sm flex items-center gap-1">
                                      <Crown className="w-3 h-3" />
                                      قهوه 80-20 عربیکا
                                    </span>
                                    <span className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                                      {formatPrice(item.price_premium || item.price)} تومان
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex justify-between items-center">
                                  <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                                    {formatPrice(item.price)}
                                  </span>
                                  <span className="text-slate-400">تومان</span>
                                </div>
                              )}
                            </div>

                            {/* Category Badge */}
                            <div className="mt-4 flex justify-between items-center">
                              <Badge className="bg-white/10 text-slate-300 border-white/20">
                                {category.display_name}
                              </Badge>
                              <Heart className="w-5 h-5 text-slate-400 hover:text-red-400 cursor-pointer transition-colors" />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-8xl mb-6">🍽️</div>
              <h3 className="text-3xl font-bold text-white mb-4">
                آیتمی یافت نشد
              </h3>
              <p className="text-slate-400 text-lg">
                {selectedCategory === "all" 
                  ? "در حال حاضر آیتمی در منو موجود نیست"
                  : "در این دسته‌بندی آیتمی موجود نیست"
                }
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer */}
      <motion.footer 
        className="relative mt-20 bg-gradient-to-r from-emerald-900 via-teal-800 to-green-900 border-t border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-8">
              {cafeSettings?.instagram_url && (
                <motion.a
                  href={cafeSettings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Instagram className="w-6 h-6" />
                </motion.a>
              )}
              {cafeSettings?.phone && (
                <motion.a
                  href={`tel:${cafeSettings.phone}`}
                  className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Phone className="w-6 h-6" />
                </motion.a>
              )}
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10 pt-8">
              <p className="text-slate-400">
                © 2024 {cafeSettings?.name || "کافه رست"}. تمامی حقوق محفوظ است.
              </p>
              <p className="text-slate-500 text-sm mt-2">
                ساخته شده با ❤️ برای بهترین تجربه کافه
              </p>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}