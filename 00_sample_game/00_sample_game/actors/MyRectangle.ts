import { Actor } from "./Actor.js";
import { IMoveStrategy } from "./IMoveStrategy.js";
import { StraightFallStrategy } from "./StraightFallStrategy.js";
import { ZigZagFallStrategy } from "./ZigZagFallStrategy.js";
import { CurveFallStrategy } from "./CurveFallStrategy.js";
import { Subject } from "./Subject.js";

export class MyRectangle extends Subject implements Actor {
  private x: number = 100;
  private y: number = 0;
  private color: string = '#FF0000';
  private width: number;
  private height: number;
  private canvasHeight: number = 600;
  private strategy: IMoveStrategy;

  constructor(x: number = 100, y: number = 0, color: string = '#FF0000', width: number = 10, height: number = 10) {
    super();
    this.x = x;
    this.y = y;
    this.color = color;
    this.width = width;
    this.height = height;
    this.strategy = this.getRandomStrategy();
  }

  private getRandomStrategy(): IMoveStrategy {
    const strategies = [
      new StraightFallStrategy(),
      new ZigZagFallStrategy(),
      new CurveFallStrategy()
    ];
    return strategies[Math.floor(Math.random() * strategies.length)];
  }

  move(delta: number): void {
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
  
  render(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  getX(): number { return this.x; }
  getY(): number { return this.y; }
  getWidth(): number { return this.width; }
  getHeight(): number { return this.height; }

  collect(): void {
    console.log("Rechteck eingesammelt!");
    this.y = 0;
    this.x = Math.random() * 500;
    this.strategy = this.getRandomStrategy();
  }
}
