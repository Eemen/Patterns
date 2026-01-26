import { IMoveStrategy } from "./IMoveStrategy";

export class StraightFallStrategy implements IMoveStrategy {
  private speed: number = 2;

  move(x: number, y: number, delta: number): { x: number; y: number } {
    return { x: x, y: y + this.speed };
  }
}
