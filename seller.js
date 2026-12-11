import { db, auth } from "./firebase-config.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged,
    updatePassword,
    EmailAuthProvider,
    reauthenticateWithCredential
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

let isSeller = false;

// ===== Получить состояние наличия товара =====
export async function getStock(productId) {
    try {
        const ref = doc(db, "productStock", String(productId));
        const snap = await getDoc(ref);
        if (!snap.exists()) return { inStock: true };
        return { inStock: snap.data().inStock !== false };
    } catch (e) {
        console.warn("Ошибка чтения наличия:", e);
        return { inStock: true };
    }
}

// ===== Проверка: совпадает ли email =====
export function canEditProduct(ownerEmail) {
    const user = auth.currentUser;
    return !!(user && user.email && ownerEmail && user.email.toLowerCase() === ownerEmail.toLowerCase());
}

// ===== Установить состояние наличия =====
export async function setStock(productId, inStock) {
    if (!auth.currentUser) throw new Error("Нет прав");
    await setDoc(doc(db, "productStock", String(productId)), {
        inStock: !!inStock,
        updatedAt: new Date().toISOString()
    }, { merge: true });
}

export function getIsSeller() { return isSeller; }

// ===== UI входа и профиля =====
export function initSellerUI(onLoginChange) {
    const btn = document.getElementById("seller-login-btn");
    const loginModal = document.getElementById("seller-modal");
    const profileModal = document.getElementById("seller-profile-modal"); // Новая модалка профиля
    
    // Элементы входа
    const closeLoginBtn = document.querySelector("#seller-modal .close-seller");
    const submitLogin = document.getElementById("seller-submit");
    const loginInput = document.getElementById("seller-login");
    const pwdInput = document.getElementById("seller-password");
    const errBox = document.getElementById("seller-error");

    // Элементы профиля
    const closeProfileBtn = document.querySelector("#seller-profile-modal .close-profile");
    const profileEmail = document.getElementById("profile-email");
    const btnLogout = document.getElementById("btn-logout");
    const btnChangePwd = document.getElementById("btn-change-pwd");
    
    // Элементы смены пароля
    const changePwdModal = document.getElementById("change-pwd-modal");
    const closeChangePwdBtn = document.querySelector("#change-pwd-modal .close-change-pwd");
    const inputOldPwd = document.getElementById("old-password");
    const inputNewPwd = document.getElementById("new-password");
    const btnSubmitPwd = document.getElementById("submit-change-pwd");
    const pwdError = document.getElementById("pwd-error");

    if (!btn) return;

    // Отслеживание входа
    onAuthStateChanged(auth, (user) => {
        if (user) {
            isSeller = true;
            btn.textContent = `👤 ${user.email}`;
            btn.classList.add("active");
            if (onLoginChange) onLoginChange(true);
        } else {
            isSeller = false;
            btn.textContent = "👤 Войти в режим продавца";
            btn.classList.remove("active");
            if (onLoginChange) onLoginChange(false);
        }
    });

    // Клик по главной кнопке
    btn.addEventListener("click", () => {
        if (isSeller) {
            // Показываем панельку профиля
            profileEmail.textContent = auth.currentUser.email;
            profileModal.style.display = "block";
        } else {
            // Показываем окно входа
            loginModal.style.display = "block";
            errBox.textContent = "";
            loginInput.value = "";
            pwdInput.value = "";
            loginInput.focus();
        }
    });

    // Закрытие модалок
    closeLoginBtn?.addEventListener("click", () => loginModal.style.display = "none");
    closeProfileBtn?.addEventListener("click", () => profileModal.style.display = "none");
    closeChangePwdBtn?.addEventListener("click", () => changePwdModal.style.display = "none");

    window.addEventListener("click", (e) => {
        if (e.target === loginModal) loginModal.style.display = "none";
        if (e.target === profileModal) profileModal.style.display = "none";
        if (e.target === changePwdModal) changePwdModal.style.display = "none";
    });

    // Вход
    const doLogin = async () => {
        const email = loginInput.value.trim();
        const pwd = pwdInput.value;
        if (!email || !pwd) {
            errBox.textContent = "Введите email и пароль";
            return;
        }
        submitLogin.disabled = true;
        submitLogin.textContent = "Проверка...";
        try {
            await signInWithEmailAndPassword(auth, email, pwd);
            loginModal.style.display = "none";
        } catch (error) {
            errBox.textContent = "Неверный email или пароль";
        } finally {
            submitLogin.disabled = false;
            submitLogin.textContent = "Войти";
        }
    };

    submitLogin?.addEventListener("click", doLogin);
    pwdInput?.addEventListener("keypress", (e) => { if (e.key === "Enter") doLogin(); });

    // Выход
    btnLogout?.addEventListener("click", () => {
        signOut(auth).catch(console.error);
        profileModal.style.display = "none";
    });

    // Открытие окна смены пароля
    btnChangePwd?.addEventListener("click", () => {
        profileModal.style.display = "none";
        changePwdModal.style.display = "block";
        pwdError.textContent = "";
        inputOldPwd.value = "";
        inputNewPwd.value = "";
    });

    // Смена пароля
    btnSubmitPwd?.addEventListener("click", async () => {
        const oldPwd = inputOldPwd.value;
        const newPwd = inputNewPwd.value;
        const user = auth.currentUser;

        if (!oldPwd || !newPwd) {
            pwdError.textContent = "Заполните оба поля";
            return;
        }
        if (newPwd.length < 6) {
            pwdError.textContent = "Новый пароль должен быть не менее 6 символов";
            return;
        }

        btnSubmitPwd.disabled = true;
        btnSubmitPwd.textContent = "Сохранение...";
        pwdError.textContent = "";

        try {
            // Firebase требует переавторизации перед сменой пароля
            const credential = EmailAuthProvider.credential(user.email, oldPwd);
            await reauthenticateWithCredential(user, credential);
            
            // Меняем пароль
            await updatePassword(user, newPwd);
            
            alert("Пароль успешно изменен!");
            changePwdModal.style.display = "none";
        } catch (error) {
            console.error(error);
            if (error.code === 'auth/wrong-password') {
                pwdError.textContent = "Неверный текущий пароль";
            } else {
                pwdError.textContent = "Ошибка: " + error.message;
            }
        } finally {
            btnSubmitPwd.disabled = false;
            btnSubmitPwd.textContent = "Сохранить";
        }
    });

    // ESC закрывает все окна
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            loginModal.style.display = "none";
            profileModal.style.display = "none";
            changePwdModal.style.display = "none";
        }
    });
}