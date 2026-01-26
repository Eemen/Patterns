import { Actor } from "./Actor.js";
import { IMoveStrategy } from "./IMoveStrategy.js";
import { StraightFallStrategy } from "./StraightFallStrategy.js";
import { ZigZagFallStrategy } from "./ZigZagFallStrategy.js";
import { CurveFallStrategy } from "./CurveFallStrategy.js";
import { IObserver } from "./IObserver.js";

export class MyTriangle implements Actor, IObserver {
  private x: number;
  private y: number;
  private color: string;
  private size: number;
  private canvasHeight: number = 600;
  private strategy: IMoveStrategy;

  constructor(x: number = 100, y: number = 0, color: string = '#FF00FF', size: number = 20) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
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
      this.y = 0;
      this.x = Math.random() * 500;
      this.strategy = this.getRandomStrategy();
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - this.size);
    ctx.lineTo(this.x - this.size, this.y + this.size);
    ctx.lineTo(this.x + this.size, this.y + this.size);
    ctx.closePath();
    ctx.fill();
  }

  onNotify(event: string): void {
    if (event === "RECTANGLE_DEAD") {
      console.log("Dreieck: Lets go");
    }
  }

  getX(): number { return this.x; }
  getY(): number { return this.y; }
  getWidth(): number { return this.size * 2; }
  getHeight(): number { return this.size * 2; }

  collect(): void {
    console.log("Dreieck eingesammelt!");
    this.y = 0;
    this.x = Math.random() * 500;
    this.strategy = this.getRandomStrategy();
  }
}
