# Excel-AI-Cleaner-
Clean your data with this excellent file 
# 🧼 منظف ومحلل ملفات البيانات الذكي (Excel & CSV Data Cleaner)

تطبيق ويب ذكي ومتكامل مصمم لمحللي البيانات لرفع، فحص، وتنظيف ملفات البيانات المجدولة (Excel و CSV) برمجياً في ثوانٍ معدودة قبل البدء في عمليات التحليل الفعلي.

A smart web application designed for data analysts to upload, inspect, and clean tabular data files (Excel & CSV) programmatically within seconds before diving into data analysis.

---

## 🚀 الميزات الرئيسية (Key Features)

* **📊 فحص وتحليل فوري:** قراءة ذكية للملفات وعرض إحصائيات دقيقة تشمل (إجمالي الصفوف، إجمالي الأعمدة، الصفوف المكررة، والقيم المفقودة/الفارغة).
* **🧼 تنظيف تلقائي للبيانات:** * إزالة الصفوف المكررة بنسبة 100%.
  * حذف الصفوف الفارغة تماماً برفق.
  * معالجة وحذف أعمدة الترقيم التلقائي العشوائية (`Unnamed`) التي تظهر عند تصدير الجداول.
  * تنظيف الفراغات النصية الزائدة من أطراف النصوص والأعمدة.
* **📥 تنزيل تلقائي آمن:** استرجاع وتنزيل الملف المنظف مباشرة بصيغته الأصلية بنقرة زر واحدة.
* **⚡ أداء سريع ومتجاوب:** واجهة مستخدم حديثة وأنيقة مبنية باستخدام Tailwind CSS ومتوافقة مع جميع الشاشات.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

**الباك إند (Backend):**
* **Python 3.12+**
* **FastAPI** (لبناء الـ API ومعالجة الطلبات بسرعة فائقة)
* **Pandas** & **Openpyxl** (لقراءة، تحليل، وتنظيف جداول البيانات)

**الفرونت إند (Frontend):**
* **HTML5** & **JavaScript (Vanilla JS - Async/Fetch API)**
* **Tailwind CSS v4** (للتصميم الأنيق والمتجاوب)

---

## 📦 طريقة التشغيل محلياً (Installation & Setup)

### 1. تثبيت المتطلبات (Backend Setup)
تأكد من تفعيل البيئة الافتراضية الخاصة بك، ثم قم بتثبيت المكتبات التالية:
```bash
pip install fastapi uvicorn pandas openpyxl jinja2 python-multipart
