import { IObserver } from "./IObserver.js";

export class Subject {
  private observers: IObserver[] = [];

  addObserver(observer: IObserver): void {
    this.observers.push(observer);
  }

  removeObserver(observer: IObserver): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  notify(event: string): void {
    for (const observer of this.observers) {
      observer.onNotify(event);
    }
  }
}
