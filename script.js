// =================================
// ASHVA GAMING - MAIN JAVASCRIPT
// =================================

document.addEventListener("DOMContentLoaded", () => {

  const loginBtn = document.getElementById("loginBtn");
  const profileBtn = document.getElementById("profileBtn");
  const communityBtn = document.getElementById("communityBtn");

  const loginModal = document.getElementById("loginModal");
  const closeModal = document.getElementById("closeModal");

  const saveProfile = document.getElementById("saveProfile");
  const usernameInput = document.getElementById("username");

  const profileName = document.getElementById("profileName");
  const profileStatus = document.getElementById("profileStatus");

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  // باز کردن پنجره ورود
  function openModal() {
    loginModal.classList.add("active");
    usernameInput.focus();
  }

  // بستن پنجره ورود
  function hideModal() {
    loginModal.classList.remove("active");
  }

  loginBtn.addEventListener("click", openModal);
  profileBtn.addEventListener("click", openModal);
  communityBtn.addEventListener("click", openModal);

  closeModal.addEventListener("click", hideModal);

  // بستن پنجره با کلیک بیرون
  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
      hideModal();
    }
  });

  // منوی موبایل
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // بستن منو بعد از انتخاب لینک
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });

  // نمایش پروفایل
  function updateProfile() {
    const savedUsername = localStorage.getItem("ashva_username");

    if (savedUsername) {
      profileName.textContent = savedUsername;
      profileStatus.textContent = "خوش آمدی! پروفایل نمایشی تو فعال است.";

      loginBtn.textContent = "خروج از حساب";
      loginBtn.onclick = logout;

    } else {
      profileName.textContent = "گیمر مهمان";
      profileStatus.textContent =
        "برای ساخت پروفایل وارد حساب نمایشی خود شو.";

      loginBtn.textContent = "ورود / ثبت‌نام";
      loginBtn.onclick = openModal;
    }
  }

  // ساخت پروفایل
  saveProfile.addEventListener("click", () => {

    const username = usernameInput.value.trim();

    if (username.length < 3) {
      alert("نام کاربری باید حداقل ۳ حرف داشته باشد.");
      return;
    }

    if (username.length > 20) {
      alert("نام کاربری نباید بیشتر از ۲۰ حرف باشد.");
      return;
    }

    localStorage.setItem("ashva_username", username);

    usernameInput.value = "";

    hideModal();
    updateProfile();

    alert("پروفایل نمایشی ASHVA ساخته شد! 🎮");
  });

  // ثبت نام با Enter
  usernameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      saveProfile.click();
    }
  });

  // خروج از پروفایل
  function logout() {
    localStorage.removeItem("ashva_username");

    updateProfile();

    alert("از پروفایل نمایشی خارج شدی.");
  }

  // بارگذاری پروفایل ذخیره شده
  updateProfile();

});
