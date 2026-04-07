import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const resendBtn = document.getElementById("resendBtn");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.textContent = "";

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await user.reload();

    if (!auth.currentUser.emailVerified) {
      message.textContent = "이메일 인증 후 로그인 가능합니다.";
      return;
    }

    message.textContent = "로그인 성공!";

    sessionStorage.setItem("loginUserEmail", user.email || "");
    sessionStorage.setItem("loginUserName", user.displayName || "");
    sessionStorage.setItem("loginUserUid", user.uid || "");

    window.location.href = "index.html";

  } catch (error) {
    console.error("로그인 에러:", error.code, error.message);
    message.textContent = "아이디 및 비밀번호가 일치하지 않습니다.";
  }
});

resendBtn?.addEventListener("click", async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      message.textContent = "먼저 로그인 시도가 필요합니다.";
      return;
    }

    await sendEmailVerification(user);
    message.textContent = "인증 메일을 다시 보냈습니다.";
  } catch (error) {
    console.error(error.code, error.message);
    message.textContent = `오류: ${error.code} / ${error.message}`;
  }
});