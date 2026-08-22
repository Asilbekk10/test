// Foydalanuvchi tizimdan o'tgan yoki o'tmaganini tekshirish uchun o'zgaruvchi
let isCyberAuthorized = false; 
let temporaryTargetSchedule = ''; // Bosilgan tugma IDsini vaqtincha eslab qolish

function showSchedule(scheduleId) {
    // 1. Agar foydalanuvchi 'darslar'ni bossa, unga har doim ruxsat bor
    if (scheduleId === 'darslar') {
        executeTabSwitch(scheduleId);
        return;
    }

    // 2. Agar boshqa tugmalarni bossa va hali ro'yxatdan o'tmagan bo'lsa - OYNA CHIQARAMIZ
    if (!isCyberAuthorized) {
        temporaryTargetSchedule = scheduleId; // Qaysi sahifaga o'tmoqchi bo'lganini saqlaymiz
        document.getElementById('cyber-auth-modal').style.display = 'flex'; // Oynani ko'rsatish
        return;
    }

    // 3. Agar ro'yxatdan o'tgan bo'lsa, to'g'ridan-to'g'ri o'tkazib yuboramiz
    executeTabSwitch(scheduleId);
}

// Sahifani almashtiruvchi ichki funksiya
function executeTabSwitch(scheduleId) {
    const contents = document.querySelectorAll('.schedule-content');
    contents.forEach(content => content.classList.remove('active-table'));

    const buttons = document.querySelectorAll('.cyber-btn');
    buttons.forEach(button => button.classList.remove('active'));
    
    const currentTarget = document.getElementById(scheduleId);
    if(currentTarget) {
        currentTarget.classList.add('active-table');
    }

    if (window.event && window.event.target) {
        window.event.target.classList.add('active');
    }
}

// TIZIMGA KIRISH (Tasdiqlash tugmasi bosilganda)
function submitCyberAuth() {
    const nameInput = document.getElementById('cyber-name').value.trim();
    const surnameInput = document.getElementById('cyber-surname').value.trim();
    const errorMsg = document.getElementById('auth-error-msg');

    // Ism va Familiya bo'shligini tekshirish
    if (nameInput === '' || surnameInput === '') {
        errorMsg.innerText = "⚠️ XATOLIK: ISM VA FAMILIYA MAJBURIY!";
        return;
    }

    // Muvaffaqiyatli kirish
    isCyberAuthorized = true;
    errorMsg.innerText = "";
    document.getElementById('cyber-auth-modal').style.display = 'none'; // Oynani yopish

    // Ism-familiyani konsolga yoki tizim sarlavhasiga chiqarish (Bonus effekt)
    document.querySelector('.cyber-title').innerText = `ACCESS GRANTED: ${nameInput.toUpperCase()} ${surnameInput.toUpperCase()} 🔓`;

    // Vaqtincha saqlangan sahifaga foydalanuvchini avtomat yo'naltirish
    executeTabSwitch(temporaryTargetSchedule);
}

// BEKOR QILISH tugmasi bosilganda oynani yopish
function closeCyberAuth() {
    document.getElementById('cyber-auth-modal').style.display = 'none';
    document.getElementById('auth-error-msg').innerText = "";
    // Qayta 'Darslar' tugmasini aktiv holatda qoldiramiz
    executeTabSwitch('darslar');
}
