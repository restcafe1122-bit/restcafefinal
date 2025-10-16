import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Coffee, Lock, User, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui";
import { motion } from "framer-motion";
import apiService from "../services/api";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    adminType: "shop" // "main" or "shop"
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("=== AdminLogin.handleSubmit() START ===");
      console.log("Admin type:", formData.adminType);
      console.log("Username:", formData.username);

      let response;
      if (formData.adminType === "main") {
        response = await apiService.loginMainAdmin({
          username: formData.username,
          password: formData.password
        });
      } else {
        response = await apiService.loginShopAdmin({
          username: formData.username,
          password: formData.password
        });
      }

      console.log("Login response:", response);

      // Store token and user info
      apiService.setToken(response.token);
      localStorage.setItem('user_type', formData.adminType);
      localStorage.setItem('user_info', JSON.stringify(response.user));

      console.log("=== AdminLogin.handleSubmit() SUCCESS ===");

      // Navigate to dashboard
      navigate(createPageUrl("AdminDashboard"));
    } catch (error) {
      console.error("Login failed:", error);
      setError(error.message || "خطا در ورود. لطفاً اطلاعات را بررسی کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="glass-card shadow-2xl border-0 bg-white/5 backdrop-blur-xl border border-white/10 relative z-10">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6 shadow-lg glow-animation">
              <Coffee className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              ورود به پنل مدیریت
            </CardTitle>
            <p className="text-slate-300 mt-2 text-lg">
              لطفاً اطلاعات ورود خود را وارد کنید
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Admin Type Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-200">
                  نوع ادمین
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                    formData.adminType === "shop" 
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg" 
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}>
                    <input
                      type="radio"
                      name="adminType"
                      value="shop"
                      checked={formData.adminType === "shop"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">ادمین فروشگاه</span>
                  </label>
                  <label className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                    formData.adminType === "main" 
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg" 
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}>
                    <input
                      type="radio"
                      name="adminType"
                      value="main"
                      checked={formData.adminType === "main"}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">ادمین اصلی</span>
                  </label>
                </div>
              </div>

              {/* Username */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">
                  نام کاربری
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    className="w-full pr-10 pl-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-right text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                    placeholder="نام کاربری خود را وارد کنید"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">
                  رمز عبور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="w-full pr-10 pl-12 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-right text-white placeholder-slate-400 backdrop-blur-sm transition-all duration-300"
                    placeholder="رمز عبور خود را وارد کنید"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    در حال ورود...
                  </div>
                ) : (
                  "ورود به پنل"
                )}
              </Button>
            </form>

            {/* Back to Menu */}
            <div className="mt-6 text-center">
              <button
                onClick={() => navigate(createPageUrl("Menu"))}
                className="text-slate-300 hover:text-purple-300 text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2 mx-auto"
              >
                ← بازگشت به منو
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
