export class StraightFallStrategy {
    constructor() {
        this.speed = 2;
    }
    move(x, y, delta) {
        return { x: x, y: y + this.speed };
    }
}
