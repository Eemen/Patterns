export interface Actor {
  move(delta: number): void;
  render(ctx: CanvasRenderingContext2D): void;
  getX(): number;
  getY(): number;
  getWidth(): number;
  getHeight(): number;
  collect?(): void;
}
