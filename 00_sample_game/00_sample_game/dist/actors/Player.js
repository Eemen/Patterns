export class Player {
    constructor() {
        this.x = 300;
        this.y = 570;
        this.width = 60;
        this.height = 30;
        this.color = '#00AA00';
        this.y = 570;
    }
    setX(x) {
        this.x = x - this.width / 2;
    }
    getX() {
        return this.x;
    }
    getY() {
        return this.y;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    move(delta) {
        // Wird durch Maus gesteuert
    }
    render(ctx) {
        // Körper
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        // Kopf
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y - 10, 12, 0, Math.PI * 2);
        ctx.fill();
    }
}
