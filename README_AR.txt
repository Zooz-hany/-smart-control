SMART CONTROL — WHITE PROFESSIONAL EDITION
==========================================
ملفات المشروع:
index.html       الموقع الرئيسي الجديد (تصميم أبيض احترافي).
admin.html       لوحة إدارة المنتجات واستفسارات العملاء.
style.css        تصميم متجاوب للموبايل والكمبيوتر.
app.js           ربط Firebase Authentication وFirestore.
firestore.rules  قواعد حماية قاعدة البيانات.
products/        سبع صور المنتجات التي أرسلتها.

النشر:
1) ارفع كل محتويات هذا المجلد إلى جذر مستودع GitHub المستخدم مع GitHub Pages.
2) تأكد أن الملفات index.html وadmin.html وstyle.css وapp.js في الجذر، وأن مجلد products بجوارها.
3) Firebase Console > Authentication > Users > افتح المدير > انسخ User UID.
4) استبدل PASTE_ADMIN_USER_UID_HERE في firestore.rules بمعرف المدير الحقيقي.
5) Firebase Console > Firestore Database > Rules > الصق القواعد بعد استبدال UID ثم Publish.
6) تأكد من تفعيل Email/Password في Authentication.
7) افتح الموقع على:
   https://zooz-hany.github.io/-smart-control/
   لوحة الإدارة:
   https://zooz-hany.github.io/-smart-control/admin.html

تنبيهات:
- رابط WhatsApp الحالي تجريبي 201000000000 ويجب تغييره لرقم الشركة الدولي.
- صور المنتجات موجودة داخل GitHub، ولا يحتاج المشروع إلى Firebase Storage.
- لا تشارك كلمة مرور المدير أو تضعها داخل الملفات.
- يجب استبدال UID قبل نشر قواعد Firestore. لا تترك القيمة التجريبية كما هي.
