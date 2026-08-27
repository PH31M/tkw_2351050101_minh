const dong = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

function applyBilling(yearly) {
  // Số tiền nằm trong data-* của HTML, không nằm trong JS: người sửa giá
  // là người làm nội dung, không phải lập trình viên.
  document.querySelectorAll("[data-price]").forEach((el) => {
    const amount = yearly ? el.dataset.yearly : el.dataset.monthly;

    if (!amount) {
      return;
    }

    el.textContent = dong.format(Number(amount));
  });

  document.querySelectorAll("[data-price-period]").forEach((el) => {
    el.textContent = yearly ? "/ năm" : "/ tháng";
  });
}

export function initPricing() {
  const toggle = document.getElementById("billing-toggle");

  if (!toggle) {
    return;
  }

  const setYearly = (yearly) => {
    toggle.setAttribute("aria-checked", String(yearly));
    applyBilling(yearly);
  };

  toggle.addEventListener("click", () => {
    setYearly(toggle.getAttribute("aria-checked") !== "true");
  });

  setYearly(false);
}
