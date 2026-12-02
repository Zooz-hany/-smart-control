import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore, collection, addDoc, getDocs, doc, updateDoc,
  deleteDoc, serverTimestamp, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* إعدادات مشروع Firebase الخاص بك */
const firebaseConfig = {
  apiKey: "AIzaSyADMpO8e0E96ERyrU3mjTZPG2TbItObMXY",
  authDomain: "smart-control-737fd.firebaseapp.com",
  projectId: "smart-control-737fd",
  storageBucket: "smart-control-737fd.firebasestorage.app",
  messagingSenderId: "339220559734",
  appId: "1:339220559734:web:fb09fff1f7b5014bbd6c57",
  measurementId: "G-PZNQFY3J25"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = id => document.getElementById(id);

if ($("year")) $("year").textContent = new Date().getFullYear();

/* عرض المنتجات المخزنة في Firestore */
async function loadPublicProducts() {
  const grid = $("productGrid");
  if (!grid) return;
  try {
    const snap = await getDocs(query(collection(db, "products"), orderBy("createdAt", "desc")));
    if (snap.empty) return; // يعرض المنتجات الافتراضية الموجودة في index.html
    grid.innerHTML = "";
    snap.forEach(item => {
      const p = item.data();
      const card = document.createElement("article");
      card.className = "product-card";
      const img = document.createElement("img");
      img.src = p.imageUrl || "";
      img.alt = p.name || "منتج سمارت كنترول";
      img.loading = "lazy";
      const body = document.createElement("div");
      const category = document.createElement("small");
      category.textContent = p.category || "لوحات تحكم";
      const title = document.createElement("h3");
      title.textContent = p.name || "";
      const desc = document.createElement("p");
      desc.textContent = p.description || "";
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "#contact";
      link.textContent = "استفسر عن المنتج ←";
      body.append(category, title, desc, link);
      card.append(img, body);
      grid.append(card);
    });
  } catch (error) {
    console.error("Products:", error);
    if ($("productsStatus")) $("productsStatus").textContent = "تعذر تحديث المنتجات من قاعدة البيانات؛ يتم عرض نماذج المعرض الثابتة.";
  }
}

/* استقبال استفسارات العملاء */
const inquiryForm = $("inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = $("sendInquiry");
    const status = $("inquiryStatus");
    button.disabled = true;
    button.textContent = "جارٍ الإرسال...";
    try {
      await addDoc(collection(db, "inquiries"), {
        name: $("customerName").value.trim(),
        phone: $("customerPhone").value.trim(),
        email: $("customerEmail").value.trim(),
        message: $("customerMessage").value.trim(),
        status: "new",
        createdAt: serverTimestamp()
      });
      status.textContent = "تم إرسال طلبك بنجاح. شكرًا لتواصلك معنا.";
      inquiryForm.reset();
    } catch (error) {
      console.error("Inquiry:", error);
      status.textContent = "لم نتمكن من إرسال الطلب. تأكد من نشر قواعد Firestore ثم حاول مرة أخرى.";
    } finally {
      button.disabled = false;
      button.textContent = "إرسال الطلب";
    }
  });
}

/* لوحة الإدارة */
const loginForm = $("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    $("loginStatus").textContent = "جارٍ تسجيل الدخول...";
    try {
      await signInWithEmailAndPassword(auth, $("loginEmail").value.trim(), $("loginPassword").value);
      $("loginStatus").textContent = "";
    } catch (error) {
      console.error("Login:", error);
      $("loginStatus").textContent = "فشل تسجيل الدخول. راجع البريد وكلمة المرور وحالة Email/Password.";
    }
  });

  onAuthStateChanged(auth, async user => {
    $("loginPanel").classList.toggle("hidden", !!user);
    $("dashboard").classList.toggle("hidden", !user);
    if (user) {
      await loadAdminProducts();
      await loadAdminInquiries();
    }
  });

  $("logoutBtn").addEventListener("click", () => signOut(auth));
}

async function loadAdminProducts() {
  const box = $("adminProducts");
  if (!box) return;
  box.textContent = "جاري تحميل المنتجات...";
  try {
    const snap = await getDocs(query(collection(db, "products"), orderBy("createdAt", "desc")));
    box.innerHTML = "";
    $("productCount").textContent = snap.size;
    if (snap.empty) box.textContent = "لا توجد منتجات مضافة في قاعدة البيانات حتى الآن.";
    snap.forEach(item => {
      const p = item.data();
      const row = document.createElement("div");
      row.className = "admin-row";
      const img = document.createElement("img");
      img.src = p.imageUrl || "";
      img.alt = "";
      const main = document.createElement("div");
      main.className = "row-main";
      const name = document.createElement("b");
      name.textContent = p.name || "منتج بدون اسم";
      const category = document.createElement("small");
      category.textContent = p.category || "بدون تصنيف";
      main.append(name, category);
      const edit = document.createElement("button");
      edit.className = "neutral-btn";
      edit.type = "button";
      edit.textContent = "تعديل";
      edit.addEventListener("click", () => fillProductForm(item.id, p));
      const remove = document.createElement("button");
      remove.className = "danger-btn";
      remove.type = "button";
      remove.textContent = "حذف";
      remove.addEventListener("click", async () => {
        if (confirm("هل أنت متأكد من حذف المنتج؟")) {
          try {
            await deleteDoc(doc(db, "products", item.id));
            await loadAdminProducts();
          } catch (error) {
            alert("تعذر الحذف. تأكد من قواعد صلاحيات المدير.");
          }
        }
      });
      row.append(img, main, edit, remove);
      box.append(row);
    });
  } catch (error) {
    console.error("Admin products:", error);
    box.textContent = "تعذر قراءة المنتجات. تحقق من نشر قواعد Firestore ومن UID المدير.";
  }
}

function fillProductForm(id, product) {
  $("editProductId").value = id;
  $("productName").value = product.name || "";
  $("productCategory").value = product.category || "";
  $("productImage").value = product.imageUrl || "";
  $("productDescription").value = product.description || "";
  $("productPrice").value = product.price || "";
  $("productFormTitle").textContent = "تعديل المنتج";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetProductForm() {
  $("productForm").reset();
  $("editProductId").value = "";
  $("productFormTitle").textContent = "إضافة منتج جديد";
}

const productForm = $("productForm");
if (productForm) {
  productForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!auth.currentUser) {
      $("productStatus").textContent = "سجل الدخول أولًا.";
      return;
    }
    const data = {
      name: $("productName").value.trim(),
      category: $("productCategory").value.trim(),
      imageUrl: $("productImage").value.trim(),
      description: $("productDescription").value.trim(),
      price: $("productPrice").value.trim(),
      updatedAt: serverTimestamp()
    };
    const id = $("editProductId").value;
    $("productStatus").textContent = "جارٍ الحفظ...";
    try {
      if (id) {
        await updateDoc(doc(db, "products", id), data);
      } else {
        await addDoc(collection(db, "products"), { ...data, createdAt: serverTimestamp() });
      }
      $("productStatus").textContent = "تم حفظ المنتج بنجاح.";
      resetProductForm();
      await loadAdminProducts();
      await loadPublicProducts();
    } catch (error) {
      console.error("Save product:", error);
      $("productStatus").textContent = "فشل الحفظ. تأكد من صلاحيات المدير في Firestore Rules.";
    }
  });
  $("cancelEdit").addEventListener("click", resetProductForm);
}

async function loadAdminInquiries() {
  const box = $("adminInquiries");
  if (!box) return;
  box.textContent = "جاري تحميل الطلبات...";
  try {
    const snap = await getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc")));
    $("inquiryCount").textContent = snap.size;
    box.innerHTML = "";
    if (snap.empty) box.textContent = "لا توجد طلبات عملاء حتى الآن.";
    snap.forEach(item => {
      const data = item.data();
      const row = document.createElement("div");
      row.className = "admin-row";
      const main = document.createElement("div");
      main.className = "row-main";
      const name = document.createElement("b");
      name.textContent = data.name || "عميل";
      const phone = document.createElement("small");
      phone.textContent = data.phone || "";
      const email = document.createElement("small");
      email.textContent = data.email || "";
      const message = document.createElement("p");
      message.className = "inquiry-message";
      message.textContent = data.message || "";
      main.append(name, phone, email, message);
      const remove = document.createElement("button");
      remove.className = "danger-btn";
      remove.textContent = "حذف الطلب";
      remove.addEventListener("click", async () => {
        if (confirm("حذف طلب العميل؟")) {
          try {
            await deleteDoc(doc(db, "inquiries", item.id));
            await loadAdminInquiries();
          } catch (error) {
            alert("تعذر حذف الطلب.");
          }
        }
      });
      row.append(main, remove);
      box.append(row);
    });
  } catch (error) {
    console.error("Inquiries:", error);
    box.textContent = "تعذر قراءة الطلبات. تحقق من قواعد Firestore وUID المدير.";
  }
}

loadPublicProducts();
