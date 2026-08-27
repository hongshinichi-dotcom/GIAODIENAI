// --- Đổi màu Header khi cuộn trang ---
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// --- Xử lý FAQ Accordion ---
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach((header) => {
  header.addEventListener("click", function () {
    const content = this.nextElementSibling;
    const icon = this.querySelector(".icon");

    if (content.style.maxHeight) {
      // Đóng
      content.style.maxHeight = null;
      icon.textContent = "+";
      this.style.color = "var(--primary-color)";
    } else {
      // Đóng các tab khác trước khi mở
      document.querySelectorAll(".accordion-content").forEach((item) => {
        item.style.maxHeight = null;
      });
      document.querySelectorAll(".accordion-header").forEach((item) => {
        item.style.color = "var(--primary-color)";
        item.querySelector(".icon").textContent = "+";
      });

      // Mở tab hiện tại
      content.style.maxHeight = content.scrollHeight + "px";
      icon.textContent = "-";
      this.style.color = "var(--secondary-color)";
    }
  });
});
