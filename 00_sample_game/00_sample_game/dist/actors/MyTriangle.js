import { StraightFallStrategy } from "./StraightFallStrategy.js";
import { ZigZagFallStrategy } from "./ZigZagFallStrategy.js";
import { CurveFallStrategy } from "./CurveFallStrategy.js";
export class MyTriangle {
    constructor(x = 100, y = 0, color = '#FF00FF', size = 20) {
        this.canvasHeight = 600;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = size;
        this.strategy = this.getRandomStrategy();
    }
    getRandomStrategy() {
        const strategies = [
            new StraightFallStrategy(),
            new ZigZagFallStrategy(),
            new CurveFallStrategy()
        ];
        return strategies[Math.floor(Math.random() * strategies.length)];
    }
    move(delta) {
        const pos = this.strategy.move(this.x, this.y, delta);
        this.x = pos.x;
        this.y = pos.y;
        if (this.y > this.canvasHeight) {
            this.y = 0;
            this.x = Math.random() * 500;
            this.strategy = this.getRandomStrategy();
        }
    }
    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - this.size);
        ctx.lineTo(this.x - this.size, this.y + this.size);
        ctx.lineTo(this.x + this.size, this.y + this.size);
        ctx.closePath();
        ctx.fill();
    }
    onNotify(event) {
        if (event === "RECTANGLE_DEAD") {
            console.log("Dreieck: Lets go");
        }
    }
    getX() { return this.x; }
    getY() { return this.y; }
    getWidth() { return this.size * 2; }
    getHeight() { return this.size * 2; }
    collect() {
        console.log("Dreieck eingesammelt!");
        this.y = 0;
        this.x = Math.random() * 500;
        this.strategy = this.getRandomStrategy();
    }
}
