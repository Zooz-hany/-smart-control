سمارت كنترول | Smart Control
============================

المحتويات:
- index.html: الموقع الرئيسي.
- admin.html: لوحة إدارة المنتجات وطلبات العملاء.
- style.css: تصميم الموقع ولوحة الإدارة.
- app.js: ربط Firebase Authentication وCloud Firestore.
- firestore.rules: قواعد حماية قاعدة البيانات.
- products/: سبع صور للمنتجات التي أرسلها صاحب المشروع.

خطوات التشغيل:
1) ارفع كل الملفات والمجلدات إلى جذر مستودع GitHub نفسه الذي يستخدم GitHub Pages.
2) افتح Firebase Console > Authentication > Users.
3) افتح مستخدم المدير وانسخ User UID.
4) افتح firestore.rules واستبدل PASTE_ADMIN_USER_UID_HERE بمعرف UID الحقيقي، دون حذف علامتي الاقتباس.
5) افتح Firebase Console > Firestore Database > Rules، والصق محتوى firestore.rules بعد استبدال UID، ثم اضغط Publish.
6) تأكد من إنشاء قاعدة Firestore في المشروع.
7) تأكد من تفعيل Authentication > Sign-in method > Email/Password.
8) افتح الموقع: https://zooz-hany.github.io/-smart-control/
9) افتح لوحة الإدارة: https://zooz-hany.github.io/-smart-control/admin.html

ملاحظات:
- لا تضع كلمة مرور المدير في أي ملف.
- Firebase Web config الظاهر في app.js إعداد عميل ويب، وليس كلمة مرور. حماية البيانات تتم بقواعد Firestore.
- هذا المشروع لا يستخدم Firebase Storage؛ صور المنتجات محفوظة في مجلد products داخل GitHub.
- في لوحة الإدارة عند إضافة منتج، يمكن استخدام رابط صورة كامل أو مسار نسبي مثل products/panel-1.webp.
- رابط واتساب في index.html تجريبي (201000000000)، استبدله برقم الشركة الدولي بدون علامة +.
- لا تشارك User UID أو كلمة مرور المدير علنًا.
