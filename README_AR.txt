خطوات الإعداد:
1- ارفع كل الملفات إلى جذر مستودع GitHub.
2- من Firebase > Authentication > Users افتح حساب المدير وانسخ User UID كاملًا.
3- استبدل PASTE_ADMIN_USER_UID_HERE في firestore.rules بالـ UID، ثم انسخ القواعد إلى Firestore > Rules واضغط Publish.
4- أضف صورك داخل مجلد images في المستودع، ثم استخدم رابط الصورة الكامل في لوحة الإدارة، مثل https://USERNAME.github.io/smart-control/images/panel-1.jpg.
5- افتح admin.html وسجل الدخول ببريد وكلمة مرور المدير.
مهم: هذا الإصدار يحفظ روابط الصور فقط ولا يرفع إلى Firebase Storage لأن Storage طلب ترقية فوترة. لا تشارك كلمة مرور المدير. بيانات Firebase Web Config عامة بطبيعتها؛ الحماية الفعلية بقواعد Firestore.
