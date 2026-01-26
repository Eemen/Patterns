// MyGame - Example implementation of Game interface
import { Game, GameFramework } from "./GameFramework.js";
import { Actor } from "./actors/Actor.js";
import { ShapeFactory } from "./actors/RectangleFactory.js";
import { MyRectangle } from "./actors/MyRectangle.js";
import { MyCircle } from "./actors/MyCircle.js";
import { MyTriangle } from "./actors/MyTriangle.js";
import { Player } from "./actors/Player.js";



class MyGame extends Game {
  private rectangles: MyRectangle[] = ShapeFactory.createRectangles(5);
  private circles: MyCircle[] = ShapeFactory.createCircles(4);
  private triangles: MyTriangle[] = ShapeFactory.createTriangles(3);
  private shapes: Actor[] = [];
  private player: Player = new Player();
  private canvas: HTMLCanvasElement | null = null;


  init(): void {
    console.log("Game started!");
    
    // Alle Shapes zusammenfügen
    this.shapes = [...this.rectangles, ...this.circles, ...this.triangles];
    
    // Observer registrieren: Kreise und Dreiecke beobachten Rechtecke
    for (const rect of this.rectangles) {
      for (const circle of this.circles) {
        rect.addObserver(circle);
      }
      for (const triangle of this.triangles) {
        rect.addObserver(triangle);
      }
    }

    // Maussteuerung
    this.canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
    if (this.canvas) {
      this.canvas.addEventListener("mousemove", (e) => {
        const rect = this.canvas!.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        this.player.setX(mouseX);
      });
    }
  }

  update(deltaTime: number): void {
    for (const shape of this.shapes) {
      shape.move(deltaTime);
    }
    
    // Kollisionserkennung mit Player
    for (const shape of this.shapes) {
      if (this.checkCollision(shape)) {
        if (shape.collect) {
          shape.collect();
        }
      }
    }
  }

  private checkCollision(shape: Actor): boolean {
    const px = this.player.getX();
    const py = this.player.getY();
    const pw = this.player.getWidth();
    const ph = this.player.getHeight();

    const sx = shape.getX();
    const sy = shape.getY();
    const sw = shape.getWidth();
    const sh = shape.getHeight();

    return px < sx + sw && px + pw > sx && py < sy + sh && py + ph > sy;
  }

  render(ctx: CanvasRenderingContext2D): void {
    for (const shape of this.shapes) {
      shape.render(ctx);
    }
    this.player.render(ctx);
  }
}

const game = new MyGame();
// Singleton Pattern: getInstance() statt new GameFramework()
const framework = GameFramework.getInstance(game, 600, 600);
framework.start();
console.log("test");
