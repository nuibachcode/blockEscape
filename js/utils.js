// Kiểm tra va chạm giữa 2 hình chữ nhật
function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {
  return x2 < x1 + w1 && x2 + w2 > x1 && y2 < y1 + h1 && y2 + h2 > y1;
}

// Tạo hiệu ứng rung (sẽ dùng trong main.js)
let shakeIntensity = 0;
function shakeCamera(amount) {
  shakeIntensity = amount;
}
