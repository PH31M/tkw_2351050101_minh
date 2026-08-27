const STORAGE_KEY = "theme";

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredTheme(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // localStorage có thể bị chặn (chế độ ẩn danh, cookie bị tắt...);
    // theme vẫn đổi được trong phiên hiện tại, chỉ không được ghi nhớ.
  }
}

export function initTheme() {
  const toggle = document.getElementById("theme-toggle");

  if (!toggle) {
    return;
  }

  const sunIcon = toggle.querySelector('[data-icon="sun"]');
  const moonIcon = toggle.querySelector('[data-icon="moon"]');

  const syncButton = (dark) => {
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute(
      "aria-label",
      dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
    );
    sunIcon?.classList.toggle("hidden", dark);
    moonIcon?.classList.toggle("hidden", !dark);
  };

  syncButton(document.documentElement.classList.contains("dark"));

  toggle.addEventListener("click", () => {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    syncButton(dark);
    writeStoredTheme(dark ? "dark" : "light");
  });
}
