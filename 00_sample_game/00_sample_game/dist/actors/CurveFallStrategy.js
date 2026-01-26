export class CurveFallStrategy {
    constructor() {
        this.speed = 2;
        this.angle = 0;
    }
    move(x, y, delta) {
        this.angle += 0.1;
        return { x: x + Math.sin(this.angle) * 3, y: y + this.speed };
    }
}
