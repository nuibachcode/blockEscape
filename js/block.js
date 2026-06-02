class Block {
  constructor(x, y, w, h, color, isFalling = false) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;
    this.isFalling = isFalling;
    this.vy = 0;
  }

  update(blocks, player, lavaY, dieFunc) {
    if (this.isFalling) {
      this.vy += 0.1;
      if (this.vy > 8) this.vy = 8;
      this.y += this.vy;

      // 1. Va chạm với block tĩnh
      for (let b of blocks) {
        if (b !== this && !b.isFalling) {
          if (
            rectIntersect(this.x, this.y, this.w, this.h, b.x, b.y, b.w, b.h)
          ) {
            this.y = b.y - this.h;
            this.land();
            return;
          }
        }
      }

      // 2. Đè player
      if (
        rectIntersect(
          this.x,
          this.y,
          this.w,
          this.h,
          player.x,
          player.y,
          player.width,
          player.height
        )
      ) {
        dieFunc("Bị gạch đè nát!");
      }
    }
  }

  land() {
    this.isFalling = false;
    this.vy = 0;
    shakeCamera(3); // Gọi hàm từ utils.js
  }

  draw(ctx, cameraY) {
    // Sau này thay đoạn này bằng: ctx.drawImage(img, ...)
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y - cameraY, this.w, this.h);

    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y - cameraY, this.w, this.h);
  }
}
