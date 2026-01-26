import { IMoveStrategy } from "./IMoveStrategy";

export class ZigZagFallStrategy implements IMoveStrategy {
  private speed: number = 2;
  private direction: number = 1;
  private counter: number = 0;

  move(x: number, y: number, delta: number): { x: number; y: number } {
    this.counter++;
    if (this.counter > 30) {
      this.direction *= -1;
      this.counter = 0;
    }
    return { x: x + this.direction * 2, y: y + this.speed };
  }
}
