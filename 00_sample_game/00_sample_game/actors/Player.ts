import { Actor } from "./Actor.js";

export class Player implements Actor {
  private x: number = 300;
  private y: number = 570;
  private width: number = 60;
  private height: number = 30;
  private color: string = '#00AA00';

  constructor() {
    this.y = 570;
  }

  setX(x: number): void {
    this.x = x - this.width / 2;
  }

  getX(): number {
    return this.x;
  }

  getY(): number {
    return this.y;
  }

  getWidth(): number {
    return this.width;
  }

  getHeight(): number {
    return this.height;
  }

  move(delta: number): void {
    // Wird durch Maus gesteuert
  }

  render(ctx: CanvasRenderingContext2D): void {
    // Körper
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Kopf
    ctx.beginPath();
    ctx.arc(this.x + this.width / 2, this.y - 10, 12, 0, Math.PI * 2);
    ctx.fill();
  }
}
