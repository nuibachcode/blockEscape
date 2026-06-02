class Player {
  constructor() {
    this.width = 30;
    this.height = 30;
    this.reset();
  }

  reset() {
    this.x = 225;
    this.y = 500;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.onWall = false;
  }

  update(blocks, lavaY, cameraY, dieFunc) {
    // Di chuyển ngang
    if (keys.left) this.vx = -MOVE_SPEED;
    else if (keys.right) this.vx = MOVE_SPEED;
    else this.vx = 0;

    this.x += this.vx;
    this.checkHorizontal(blocks);

    // Di chuyển dọc
    this.vy += GRAVITY;

    // Wall Slide
    this.onWall = false;
    if (
      this.vy > 0 &&
      ((keys.left && this.checkWall(blocks, -1)) ||
        (keys.right && this.checkWall(blocks, 1)))
    ) {
      this.onWall = true;
      if (this.vy > WALL_SLIDE_SPEED) this.vy = WALL_SLIDE_SPEED;
    }

    this.y += this.vy;
    this.onGround = false;
    this.checkVertical(blocks);

    // Giới hạn màn hình
    if (this.x < 0) this.x = 0;
    if (this.x + this.width > CANVAS_WIDTH) this.x = CANVAS_WIDTH - this.width;

    // Check chết
    if (this.y + this.height > lavaY) dieFunc("Chết đuối!");
    if (this.y > cameraY + CANVAS_HEIGHT + 100) dieFunc("Rơi xuống vực!");
  }

  jump() {
    if (this.onGround) {
      this.vy = JUMP_FORCE;
    } else if (this.onWall) {
      this.vy = JUMP_FORCE;
      if (keys.left) this.vx = MOVE_SPEED * 1.5;
      else if (keys.right) this.vx = -MOVE_SPEED * 1.5;
    }
  }

  // Các hàm check va chạm được đưa vào class này cho gọn
  checkHorizontal(blocks) {
    for (let b of blocks) {
      if (
        !b.isFalling &&
        rectIntersect(
          this.x,
          this.y,
          this.width,
          this.height,
          b.x,
          b.y,
          b.w,
          b.h
        )
      ) {
        if (this.vx > 0) this.x = b.x - this.width;
        else if (this.vx < 0) this.x = b.x + b.w;
        this.vx = 0;
      }
    }
  }

  checkVertical(blocks) {
    for (let b of blocks) {
      if (
        !b.isFalling &&
        rectIntersect(
          this.x,
          this.y,
          this.width,
          this.height,
          b.x,
          b.y,
          b.w,
          b.h
        )
      ) {
        if (this.vy > 0) {
          this.y = b.y - this.height;
          this.onGround = true;
          this.vy = 0;
        } else if (this.vy < 0) {
          this.y = b.y + b.h;
          this.vy = 0;
        }
      }
    }
  }

  checkWall(blocks, dir) {
    let checkX = this.x + (dir === 1 ? this.width + 2 : -2);
    for (let b of blocks) {
      if (
        !b.isFalling &&
        rectIntersect(checkX, this.y, 1, this.height, b.x, b.y, b.w, b.h)
      )
        return true;
    }
    return false;
  }

  draw(ctx, cameraY) {
    ctx.fillStyle = COLOR_PLAYER;
    ctx.fillRect(this.x, this.y - cameraY, this.width, this.height);
    // Vẽ mắt
    ctx.fillStyle = "black";
    if (this.vx >= 0) {
      ctx.fillRect(this.x + 18, this.y - cameraY + 8, 4, 4);
      ctx.fillRect(this.x + 8, this.y - cameraY + 8, 4, 4);
    } else {
      ctx.fillRect(this.x + 2, this.y - cameraY + 8, 4, 4);
      ctx.fillRect(this.x + 12, this.y - cameraY + 8, 4, 4);
    }
  }
}
