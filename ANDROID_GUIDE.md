# راهنمای تبدیل به اپلیکیشن اندروید 📱

## روش‌های تبدیل وب‌اپ به اپلیکیشن اندروید

### روش ۱: استفاده از Capacitor (پیشنهادی)

Capacitor بهترین روش برای تبدیل وب‌اپلیکیشن به اپلیکیشن native اندروید است.

#### مراحل:

```bash
# ۱. نصب Capacitor
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android

# ۲. مقداردهی اولیه
npx cap init "سامانه امور مالی شهرداری" "ir.municipality.finance" --web-dir=dist

# ۳. ساخت وب‌اپ
npm run build

# ۴. اضافه کردن پلتفرم اندروید
npx cap add android

# ۵. سینک کردن فایل‌ها
npx cap sync

# ۶. باز کردن در Android Studio
npx cap open android
```

#### تنظیمات capacitor.config.ts:
```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ir.municipality.finance',
  appName: 'سامانه امور مالی شهرداری',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#059669',
      showSpinner: false,
    },
  },
};

export default config;
```

### روش ۲: استفاده از TWA (Trusted Web Activity)

TWA برای زمانی مناسب است که وب‌اپ شما روی یک دامنه معتبر با SSL قرار دارد.

```bash
# نصب Bubblewrap
npm install -g @bubblewrap/cli

# مقداردهی اولیه
bubblewrap init --manifest=https://your-domain.com/manifest.json

# ساخت APK
bubblewrap build
```

### روش ۳: استفاده از PWA Builder

1. وب‌اپ خود را روی یک دامنه با HTTPS قرار دهید
2. به [pwabuilder.com](https://www.pwabuilder.com) بروید
3. آدرس وب‌اپ را وارد کنید
4. پکیج اندروید را دانلود کنید

## اضافه کردن قابلیت‌های Native

### دسترسی به دوربین (برای اسکن اسناد)
```bash
npm install @capacitor/camera
npx cap sync
```

### اعلان‌های Push
```bash
npm install @capacitor/push-notifications
npx cap sync
```

### ذخیره‌سازی محلی
```bash
npm install @capacitor/preferences
npx cap sync
```

### احراز هویت بیومتریک
```bash
npm install @capacitor-community/native-market
npx cap sync
```

## تنظیمات AndroidManifest.xml

```xml
<!-- دسترسی به اینترنت -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

<!-- دسترسی به دوربین (اختیاری) -->
<uses-permission android:name="android.permission.CAMERA" />

<!-- تنظیمات صفحه -->
<application
    android:allowBackup="true"
    android:icon="@mipmap/ic_launcher"
    android:label="@string/app_name"
    android:theme="@style/AppTheme"
    android:usesCleartextTraffic="true">
    
    <activity
        android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
        android:name="ir.municipality.finance.MainActivity"
        android:label="@string/title_main_activity"
        android:theme="@style/AppTheme.NoActionBar"
        android:launchMode="singleTask"
        android:exported="true">
        
        <intent-filter>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LAUNCHER" />
        </intent-filter>
    </activity>
</application>
```

## ساخت فایل‌های انتشار

### ساخت APK (برای تست)
```bash
# در Android Studio:
# Build > Build Bundle(s) / APK(s) > Build APK(s)
```

### ساخت AAB (برای انتشار در کافه‌بازار یا گوگل‌پلی)
```bash
# در Android Studio:
# Build > Build Bundle(s) / APK(s) > Build Bundle(s)
```

## انتشار در مارکت‌های ایرانی

### کافه‌بازار
1. فایل AAB یا APK را آماده کنید
2. به [developer.cafebazaar.ir](https://developer.cafebazaar.ir) بروید
3. اپلیکیشن را ثبت کنید
4. اطلاعات، اسکرین‌شات و توضیحات را وارد کنید
5. فایل را آپلود و برای بررسی ارسال کنید

### مایکت
1. به [developer.myket.ir](https://developer.myket.ir) بروید
2. مراحل مشابه کافه‌بازار

### گوگل‌پلی
1. فایل AAB را آماده کنید
2. به [play.google.com/console](https://play.google.com/console) بروید
3. اپلیکیشن جدید بسازید
4. اطلاعات و اسکرین‌شات‌ها را وارد کنید
5. هزینه ۲۵ دلار یک‌باره پرداخت کنید

## نکات مهم

### بهینه‌سازی عملکرد
- از Lazy Loading برای صفحات استفاده کنید
- تصاویر را بهینه کنید (WebP)
- از Service Worker برای کش کردن استفاده کنید
- حجم JS را کاهش دهید (Code Splitting)

### امنیت
- از HTTPS استفاده کنید
- توکن‌ها را در Secure Storage ذخیره کنید
- از Certificate Pinning استفاده کنید
- اطلاعات حساس را رمزنگاری کنید

### UX/UI
- از Splash Screen استفاده کنید
- انیمیشن‌ها را بهینه کنید
- از Native Navigation استفاده کنید
- حالت Offline را پشتیبانی کنید

## منابع مفید

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [PWA Builder](https://www.pwabuilder.com)
- [کافه‌بازار توسعه‌دهندگان](https://cafebazaar.ir/rules/?l=fa)

---

**نکته**: برای بهترین تجربه کاربری، پیشنهاد می‌شود از Capacitor استفاده کنید و قابلیت‌های native مورد نیاز را اضافه کنید.
