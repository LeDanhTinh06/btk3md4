function update(previewPic) {
  console.log("Sự kiện kích hoạt:", previewPic.alt);
  const divImage = document.getElementById("image");

  // Thay đổi nền & văn bản
  divImage.style.backgroundImage = `url(${previewPic.src})`;
  divImage.textContent = previewPic.alt;
}

function unDo() {
  console.log("Hoàn tác sự kiện.");
  const divImage = document.getElementById("image");

  // Khôi phục lại nền và nội dung ban đầu
  divImage.style.backgroundImage = "url('')";
  divImage.textContent = "Di chuột hoặc nhấn tab để chọn ảnh bên dưới.";
}

// Thêm onload event
window.onload = function addTabFocus() {
  console.log("Trang đã tải xong – thêm tabindex cho ảnh.");

  const images = document.querySelectorAll("img");
  for (let i = 0; i < images.length; i++) {
    // Thêm khả năng tab bằng bàn phím
    images[i].setAttribute("tabindex", "0");
  }
};
