#!/bin/bash

echo "🚀 آماده‌سازی پروژه برای deploy روی لیارا..."
echo "================================================"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 نصب dependencies...${NC}"
    npm install
fi

# Build the project
echo -e "${BLUE}🔨 Build کردن پروژه...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build موفقیت‌آمیز بود!${NC}"
else
    echo -e "${RED}❌ خطا در Build${NC}"
    exit 1
fi

# Test the build
echo -e "${BLUE}🧪 تست build...${NC}"
if [ -d "dist" ] && [ -f "dist/index.html" ]; then
    echo -e "${GREEN}✅ فایل‌های build آماده هستند${NC}"
else
    echo -e "${RED}❌ فایل‌های build یافت نشدند${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 پروژه آماده deploy است!${NC}"
echo ""
echo -e "${YELLOW}📋 مراحل بعدی:${NC}"
echo "1. کد را در گیت‌هاب push کنید:"
echo "   git add ."
echo "   git commit -m 'Deploy ready'"
echo "   git push origin main"
echo ""
echo "2. در لیارا:"
echo "   - یک برنامه React جدید ایجاد کنید"
echo "   - ریپازیتوری گیت‌هاب را متصل کنید"
echo "   - Build Command: npm run build"
echo "   - Publish Directory: dist"
echo ""
echo -e "${BLUE}📊 اطلاعات پروژه:${NC}"
echo "   - نوع: React SPA"
echo "   - Build Output: dist/"
echo "   - Port: 3000"
echo "   - Database: localStorage (بدون نیاز به دیتابیس)"
echo ""
echo -e "${GREEN}🔐 اطلاعات ورود:${NC}"
echo "   - کد مخفی: admin1"
echo "   - ادمین اصلی: admin / admin123"
echo "   - ادمین فروشگاه: shopadmin / shop123"
echo ""
echo -e "${YELLOW}💡 نکات مهم:${NC}"
echo "   - تمام داده‌ها در localStorage ذخیره می‌شوند"
echo "   - نیازی به بک‌اند یا دیتابیس نیست"
echo "   - برای پاک کردن داده‌ها: localStorage.clear()"