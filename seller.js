import { db } from "./firebase-config.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ===== Состояние =====
let isSeller = false;
let sellerLogin = null;

// ===== Хэш пароля (тот же алгоритм, что и при создании) =====
async function hashPassword(pwd) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pwd));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

// ===== Проверка, что это продавец =====
async function verifySeller(login, password) {
    try {
        const ref = doc(db, "sellers", login);
        const snap = await getDoc(ref);
        if (!snap.exists()) return false;
        const data = snap.data();
        const hashed = await hashPassword(password);
        // Поддерживаем и хэш, и открытый пароль (для совместимости)
        return data.password === hashed || data.password === password;
    } catch (e) {
        console.error("Ошибка проверки продавца:", e);
        return false;
    }
}

// ===== Получить состояние наличия товара =====
export async function getStock(productId) {
    try {
        const ref = doc(db, "productStock", String(productId));
        const snap = await getDoc(ref);
        if (!snap.exists()) return { inStock: true }; // по умолчанию в наличии
        return { inStock: snap.data().inStock !== false };
    } catch (e) {
        console.warn("Ошибка чтения наличия:", e);
        return { inStock: true };
    }
}

// ===== Установить состояние наличия =====
export async function setStock(productId, inStock) {
    if (!isSeller) throw new Error("Нет прав");
    await setDoc(doc(db, "productStock", String(productId)), {
        inStock: !!inStock,
        updatedBy: sellerLogin,
        updatedAt: new Date().toISOString()
    }, { merge: true });
}

// ===== Публичный API =====
export function getIsSeller() { return isSeller; }
export function getSellerLogin() { return sellerLogin; }

// ===== Инициализация UI входа =====
export function initSellerUI(onLoginChange) {
    const btn = document.getElementById("seller-login-btn");
    const modal = document.getElementById("seller-modal");
    const closeBtn = document.querySelector("#seller-modal .close-seller");
    const submit = document.getElementById("seller-submit");
    const loginInput = document.getElementById("seller-login");
    const pwdInput = document.getElementById("seller-password");
    const errBox = document.getElementById("seller-error");

    if (!btn) return;

    // Проверка сохранённой сессии
    const saved = localStorage.getItem("seller_session");
    if (saved) {
        try {
            const s = JSON.parse(saved);
            isSeller = true;
            sellerLogin = s.login;
            btn.textContent = `👤 Продавец: ${s.login} (выйти)`;
            btn.classList.add("active");
            if (onLoginChange) onLoginChange(true);
        } catch {}
    }

    btn.addEventListener("click", () => {
        if (isSeller) {
            // Выход
            localStorage.removeItem("seller_session");
            isSeller = false;
            sellerLogin = null;
            btn.textContent = "👤 Войти в режим продавца";
            btn.classList.remove("active");
            if (onLoginChange) onLoginChange(false);
        } else {
            modal.style.display = "block";
            errBox.textContent = "";
            loginInput.value = "";
            pwdInput.value = "";
            loginInput.focus();
        }
    });

    closeBtn?.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    const doLogin = async () => {
        const login = loginInput.value.trim();
        const pwd = pwdInput.value;
        if (!login || !pwd) {
            errBox.textContent = "Введите логин и пароль";
            return;
        }
        submit.disabled = true;
        submit.textContent = "Проверка...";
        const ok = await verifySeller(login, pwd);
        submit.disabled = false;
        submit.textContent = "Войти";

        if (ok) {
            isSeller = true;
            sellerLogin = login;
            localStorage.setItem("seller_session", JSON.stringify({ login }));
            modal.style.display = "none";
            btn.textContent = `👤 Продавец: ${login} (выйти)`;
            btn.classList.add("active");
            if (onLoginChange) onLoginChange(true);
        } else {
            errBox.textContent = "Неверный логин или пароль";
        }
    };

    submit.addEventListener("click", doLogin);
    pwdInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") doLogin();
    });

    // ESC закрывает
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.style.display = "none";
    });
}