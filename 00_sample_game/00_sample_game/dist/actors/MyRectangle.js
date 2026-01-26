import { StraightFallStrategy } from "./StraightFallStrategy.js";
import { ZigZagFallStrategy } from "./ZigZagFallStrategy.js";
import { CurveFallStrategy } from "./CurveFallStrategy.js";
import { Subject } from "./Subject.js";
export class MyRectangle extends Subject {
    constructor(x = 100, y = 0, color = '#FF0000', width = 10, height = 10) {
        super();
        this.x = 100;
        this.y = 0;
        this.color = '#FF0000';
        this.canvasHeight = 600;
        this.x = x;
        this.y = y;
        this.color = color;
        this.width = width;
        this.height = height;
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
            this.notify("RECTANGLE_DEAD");
            this.y = 0;
            this.x = Math.random() * 500;
            this.strategy = this.getRandomStrategy();
        }
    }
    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    getX() { return this.x; }
    getY() { return this.y; }
    getWidth() { return this.width; }
    getHeight() { return this.height; }
    collect() {
        console.log("Rechteck eingesammelt!");
        this.y = 0;
        this.x = Math.random() * 500;
        this.strategy = this.getRandomStrategy();
    }
}
