import { Actor } from "./Actor.js";
import { MyRectangle } from "./MyRectangle.js";
import { MyCircle } from "./MyCircle.js";
import { MyTriangle } from "./MyTriangle.js";

export class ShapeFactory {
  static createRectangle(yOffset: number = 0): MyRectangle {
    const x = Math.random() * 500;
    const y = -yOffset;
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 20 + Math.random() * 20;
    return new MyRectangle(x, y, color, size, size);
  }

  static createCircle(yOffset: number = 0): MyCircle {
    const x = Math.random() * 500;
    const y = -yOffset;
    const colors = ['#00FFFF', '#FFA500', '#800080', '#008000'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const radius = 10 + Math.random() * 15;
    return new MyCircle(x, y, color, radius);
  }

  static createTriangle(yOffset: number = 0): MyTriangle {
    const x = Math.random() * 500;
    const y = -yOffset;
    const colors = ['#FFD700', '#DC143C', '#4169E1'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 15 + Math.random() * 15;
    return new MyTriangle(x, y, color, size);
  }

  static createRectangles(count: number): MyRectangle[] {
    const rectangles: MyRectangle[] = [];
    for (let i = 0; i < count; i++) {
      rectangles.push(this.createRectangle(i * 100));
    }
    return rectangles;
  }

  static createCircles(count: number): MyCircle[] {
    const circles: MyCircle[] = [];
    for (let i = 0; i < count; i++) {
      circles.push(this.createCircle(i * 80));
    }
    return circles;
  }

  static createTriangles(count: number): MyTriangle[] {
    const triangles: MyTriangle[] = [];
    for (let i = 0; i < count; i++) {
      triangles.push(this.createTriangle(i * 120));
    }
    return triangles;
  }
}
