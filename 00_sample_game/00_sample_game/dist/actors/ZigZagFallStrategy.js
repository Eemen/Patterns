export class ZigZagFallStrategy {
    constructor() {
        this.speed = 2;
        this.direction = 1;
        this.counter = 0;
    }
    move(x, y, delta) {
        this.counter++;
        if (this.counter > 30) {
            this.direction *= -1;
            this.counter = 0;
        }
        return { x: x + this.direction * 2, y: y + this.speed };
    }
}
