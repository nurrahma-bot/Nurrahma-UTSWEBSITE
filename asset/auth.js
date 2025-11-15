// auth.js
// place in same folder and include in pages that need auth functions

function saveUser(user) {
  localStorage.setItem("eduart_user", JSON.stringify(user));
}
function getUser() {
  const s = localStorage.getItem("eduart_user");
  return s ? JSON.parse(s) : null;
}
function loginLocal(username, password) {
  const u = getUser();
  if (!u) return { ok: false, msg: "Akun tidak ditemukan. Silakan daftar." };
  if (u.username !== username || u.password !== password)
    return { ok: false, msg: "Username/Password salah." };
  localStorage.setItem(
    "eduart_logged",
    JSON.stringify({ username: username, ts: Date.now() })
  );
  return { ok: true };
}
function isLogged() {
  return !!localStorage.getItem("eduart_logged");
}
function logoutLocal() {
  localStorage.removeItem("eduart_logged");
}
function requireLogin() {
  if (!isLogged()) {
    window.location.href = "login.html";
  }
}
