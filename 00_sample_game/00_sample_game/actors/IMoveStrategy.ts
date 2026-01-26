export interface IMoveStrategy {
  move(x: number, y: number, delta: number): { x: number; y: number };
}
