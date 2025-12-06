// ============================================
// بيانات المحافظات والمديريات اليمنية
// ============================================

const yemenData = {
    "أمانة العاصمة": ["صنعاء", "معين", "الروضة", "بني الحارث"],
    "محافظة عدن": ["عدن", "الشيخ عثمان", "البريقة", "دار سعد", "كريتر", "المعلا", "التواهي", "الحسين"],
    "محافظة حضرموت": ["المكلا", "سيئون", "شبوة", "تريم", "الشحر"],
    "محافظة تعز": ["تعز", "المعافر", "الوازعية", "الشرقية", "الدعيني"],
    "محافظة لحج": ["الحوطة", "يافع", "العبدية", "الشعيبة"],
    "محافظة الضالع": ["الضالع", "دمت", "العزيزية", "الحسيني"],
    "محافظة ريمة": ["ريمة", "كتاف", "الجعفرية", "أم لؤي"],
    "محافظة صعدة": ["صعدة", "كتاف", "الدهاب", "رازح"],
    "محافظة صنعاء": ["صنعاء", "ذمار", "الروضة", "خولان"],
    "محافظة إب": ["إب", "يريم", "جبلة", "السياني"],
    "محافظة ذمار": ["الحداء", "عنس" ,"  جهران"," مغرب عنس " ," جبل الشرق " ," عتمة " ,"  وصاب السافل" ,"  وصاب العالي "," مديرية المدينة "," ضوران "," المنار "  ],
    "محافظة البيضاء": ["البيضاء", "ناعم", "العدين", "الجوبة"],
    "محافظة الجوف": ["الجوف", "مأرب", "الحزم", "الحسيني"],
    "محافظة الحديدة": ["الحديدة", "الخوخة", "باجل", "الدريهمي"],
    "محافظة المهرة": ["الغيضة", "ثمريت", "حصوة", "القشن"],
    "محافظة المحويت": ["المحويت", "كهران", "الطيال", "الجماعة"],
    "محافظة أبين": ["زنجبار", "شقرة", "لودر", "جعار"],
    "محافظة شبوة": ["عتق", "الغيضة", "حجر", "الحوطة"],
    "محافظة مأرب":["الوادي","الجوبة "," رغوان "," المدينة "," حريب "," بدبدة ","  ماهلية " ,"  صرواح "," رحبة ","  مجزر"," مدغل "],
    "محافظة حجة": ["حجة", "الزاهر", "الجراف", "الشرقية"],
    "محافظة سقطرى": ["سقطرى", "قلنسيه", "درسه", "عديبو"]
};

// ============================================
// إدارة الحالة
// ============================================

let isLoggedIn = false;
let currentUser = null;
let registrations = [];

// تحميل البيانات من localStorage
function loadData() {
    const saved = localStorage.getItem('registrations');
    if (saved) {
        registrations = JSON.parse(saved);
    }
    
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn === 'true') {
        isLoggedIn = true;
        currentUser = localStorage.getItem('username');
    }
}

// حفظ البيانات في localStorage
function saveData() {
    localStorage.setItem('registrations', JSON.stringify(registrations));
}

// ============================================
// التنقل بين الصفحات
// ============================================

function goToHome() {
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'home.html';
    }
}

function goToSupport() {
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'support.html';
    }
}

function goToDashboard() {
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'dashboard.html';
    }
}

// ============================================
// تسجيل الدخول
// ============================================

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // التحقق من البيانات (بيانات اختبار: admin / 123456)
    if (username === 'alsarem' || password === '1111') {
        isLoggedIn = true;
        currentUser = username;
        
        // حفظ في localStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        
        // الذهاب للصفحة الرئيسية
        window.location.href = 'home.html';
    } else {
        alert('بيانات غير صحيحة! استخدم: alsarem / 1111');
    }
}

function handleLogout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        isLoggedIn = false;
        currentUser = null;
        
        // حذف من localStorage
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        
        // الذهاب لصفحة الدخول
        window.location.href = 'login.html';
    }
}

// ============================================
// تحديث قائمة المديريات
// ============================================

function populateGovernorates() {
    const select = document.getElementById('governorate');
    if (!select) return;
    
    select.innerHTML = '<option value="">اختر المحافظة</option>';
    
    for (const governorate in yemenData) {
        const option = document.createElement('option');
        option.value = governorate;
        option.textContent = governorate;
        select.appendChild(option);
    }
}

function updateDistricts() {
    const governorateSelect = document.getElementById('governorate');
    const districtSelect = document.getElementById('district');
    
    if (!governorateSelect || !districtSelect) return;
    
    const selectedGovernorate = governorateSelect.value;
    
    districtSelect.innerHTML = '<option value="">اختر المديرية</option>';
    
    if (selectedGovernorate && yemenData[selectedGovernorate]) {
        const districts = yemenData[selectedGovernorate];
        districts.forEach(district => {
            const option = document.createElement('option');
            option.value = district;
            option.textContent = district;
            districtSelect.appendChild(option);
        });
    }
}

// ============================================
// التحقق من النموذج
// ============================================

function validateForm() {
    const errors = {};
    
    const name = document.getElementById('name').value.trim();
    const governorate = document.getElementById('governorate').value;
    const district = document.getElementById('district').value;
    const address = document.getElementById('address').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    
    // التحقق من الاسم
    if (!name) {
        errors.name = 'الاسم مطلوب';
    }
    
    // التحقق من المحافظة
    if (!governorate) {
        errors.governorate = 'المحافظة مطلوبة';
    }
    
    // التحقق من المديرية
    if (!district) {
        errors.district = 'المديرية مطلوبة';
    }
    
    // التحقق من السكن
    if (!address) {
        errors.address = 'السكن الحالي مطلوب';
    }
    
    // التحقق من الهاتف
    if (!phone) {
        errors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^\d{9,}$/.test(phone.replace(/\s/g, ''))) {
        errors.phone = 'رقم الهاتف غير صحيح';
    }
    
    // التحقق من البريد الإلكتروني (اختياري)
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'البريد الإلكتروني غير صحيح';
    }
    
    return errors;
}

function displayErrors(errors) {
    // مسح الأخطاء السابقة
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    // عرض الأخطاء الجديدة
    for (const field in errors) {
        const errorElement = document.getElementById(`${field}-error`);
        if (errorElement) {
            errorElement.textContent = errors[field];
        }
    }
}

// ============================================
// تسجيل المستخدم
// ============================================

function handleRegistration(event) {
    event.preventDefault();
    
    // التحقق من النموذج
    const errors = validateForm();
    displayErrors(errors);
    
    if (Object.keys(errors).length > 0) {
        return;
    }
    
    // جمع البيانات
    const registration = {
        id: Date.now(),
        name: document.getElementById('name').value.trim(),
        governorate: document.getElementById('governorate').value,
        district: document.getElementById('district').value,
        address: document.getElementById('address').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        registeredAt: new Date().toLocaleString('ar-YE')
    };
    
    // إضافة التسجيل
    registrations.push(registration);
    saveData();
    
    // عرض رسالة النجاح
    const successMessage = document.getElementById('success-message');
    if (successMessage) {
        successMessage.classList.remove('hidden');
    }
    
    // مسح النموذج
    document.getElementById('registration-form').reset();
    
    // إعادة تعيين قائمة المديريات
    const districtSelect = document.getElementById('district');
    if (districtSelect) {
        districtSelect.innerHTML = '<option value="">اختر المديرية</option>';
    }
    
    // إخفاء الرسالة بعد 3 ثوان
    setTimeout(() => {
        if (successMessage) {
            successMessage.classList.add('hidden');
        }
    }, 3000);
}

// ============================================
// لوحة الإدارة
// ============================================

function loadDashboard() {
    // تحديث الإحصائيات
    const totalRegistrations = registrations.length;
    const today = new Date().toLocaleDateString('ar-YE');
    const todayRegistrations = registrations.filter(reg => {
        return reg.registeredAt.includes(today);
    }).length;
    
    const registrationRate = totalRegistrations > 0 
        ? (todayRegistrations / totalRegistrations * 100).toFixed(1)
        : 0;
    
    const totalElement = document.getElementById('total-registrations');
    const todayElement = document.getElementById('today-registrations');
    const rateElement = document.getElementById('registration-rate');
    
    if (totalElement) totalElement.textContent = totalRegistrations;
    if (todayElement) todayElement.textContent = todayRegistrations;
    if (rateElement) rateElement.textContent = registrationRate + '%';
    
    // تحديث جدول التسجيلات
    const tbody = document.getElementById('registrations-tbody');
    
    if (!tbody) return;
    
    if (registrations.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="no-data">لا توجد تسجيلات حتى الآن</td></tr>';
        return;
    }
    
    tbody.innerHTML = registrations.map(reg => `
        <tr>
            <td>${reg.name}</td>
            <td>${reg.governorate}</td>
            <td>${reg.district}</td>
            <td>${reg.phone}</td>
            <td>${reg.email || '-'}</td>
            <td>${reg.registeredAt}</td>
            <td>
                <button class="btn-delete" onclick="deleteRegistration(${reg.id})">حذف</button>
            </td>
        </tr>
    `).join('');
}

function deleteRegistration(id) {
    if (confirm('هل تريد حذف هذا التسجيل؟')) {
        registrations = registrations.filter(reg => reg.id !== id);
        saveData();
        loadDashboard();
    }
}

function exportToCSV() {
    if (registrations.length === 0) {
        alert('لا توجد تسجيلات للتصدير');
        return;
    }
    
    // إنشاء رؤوس الأعمدة
    const headers = ['الاسم', 'المحافظة', 'المديرية', 'السكن', 'الهاتف', 'البريد الإلكتروني', 'التاريخ'];
    
    // إنشاء صفوف البيانات
    const rows = registrations.map(reg => [
        reg.name,
        reg.governorate,
        reg.district,
        reg.address,
        reg.phone,
        reg.email,
        reg.registeredAt
    ]);
    
    // إنشاء محتوى CSV
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });
    
    // تحميل الملف
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `registrations_${new Date().toLocaleDateString('ar-YE')}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ============================================
// نسخ النص
// ============================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('تم النسخ بنجاح!');
    }).catch(err => {
        console.error('فشل النسخ:', err);
    });
}

// ============================================
// التهيئة
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // تحميل البيانات
    loadData();
    
    // تعبئة قائمة المحافظات
    populateGovernorates();
    
    // تحميل لوحة الإدارة إذا كنا فيها
    if (document.getElementById('dashboard-page')) {
        loadDashboard();
    }
    
    // التحقق من حالة تسجيل الدخول
    if (!isLoggedIn && document.getElementById('home-page')) {
        window.location.href = 'login.html';
    }
    
    // إضافة مستمع لحدث تغيير المحافظة
    const governorateSelect = document.getElementById('governorate');
    if (governorateSelect) {
        governorateSelect.addEventListener('change', updateDistricts);
    }
});

// ============================================
// معالجات إضافية
// ============================================

// منع إرسال النموذج عند الضغط على Enter في حقول معينة
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && event.target.tagName === 'SELECT') {
        event.preventDefault();
    }
});
