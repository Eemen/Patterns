import { IMoveStrategy } from "./IMoveStrategy";

export class CurveFallStrategy implements IMoveStrategy {
  private speed: number = 2;
  private angle: number = 0;

  move(x: number, y: number, delta: number): { x: number; y: number } {
    this.angle += 0.1;
    return { x: x + Math.sin(this.angle) * 3, y: y + this.speed };
  }
}
