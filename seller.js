import { db, auth } from "./firebase-config.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

let isSeller = false;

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

// ===== Проверка: совпадает ли email текущего пользователя с ownerEmail товара =====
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

// ===== UI входа =====
export function initSellerUI(onLoginChange) {
    const btn = document.getElementById("seller-login-btn");
    const modal = document.getElementById("seller-modal");
    const closeBtn = document.querySelector("#seller-modal .close-seller");
    const submit = document.getElementById("seller-submit");
    const emailInput = document.getElementById("seller-login");
    const pwdInput = document.getElementById("seller-password");
    const errBox = document.getElementById("seller-error");

    if (!btn) return;

    onAuthStateChanged(auth, (user) => {
        if (user) {
            isSeller = true;
            btn.textContent = `👤 ${user.email} (выйти)`;
            btn.classList.add("active");
            if (onLoginChange) onLoginChange(true);
        } else {
            isSeller = false;
            btn.textContent = "👤 Войти в режим продавца";
            btn.classList.remove("active");
            if (onLoginChange) onLoginChange(false);
        }
    });

    btn.addEventListener("click", () => {
        if (isSeller) {
            signOut(auth).catch(console.error);
        } else {
            modal.style.display = "block";
            errBox.textContent = "";
            emailInput.value = "";
            pwdInput.value = "";
            emailInput.focus();
        }
    });

    closeBtn?.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    const doLogin = async () => {
        const email = emailInput.value.trim();
        const pwd = pwdInput.value;
        if (!email || !pwd) {
            errBox.textContent = "Введите email и пароль";
            return;
        }
        submit.disabled = true;
        submit.textContent = "Проверка...";
        try {
            await signInWithEmailAndPassword(auth, email, pwd);
            modal.style.display = "none";
        } catch (error) {
            console.error(error);
            errBox.textContent = "Неверный email или пароль";
        } finally {
            submit.disabled = false;
            submit.textContent = "Войти";
        }
    };

    submit.addEventListener('click', doLogin);
    pwdInput.addEventListener('keypress', (e) => {
        if (e.key === "Enter") doLogin();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") modal.style.display = "none";
    });
}