// src/model/GameModel.ts
export class GameModel {
  multiplier = 1.0;
  crashed = false;
  cashedOut = false;
  crashPoint: number;

  constructor() {
    this.crashPoint = 1 + Math.random() * 10; // random between 1x–10x
  }

  update() {
    if (this.crashed || this.cashedOut) return;

    this.multiplier += 0.01;
    if (this.multiplier >= this.crashPoint) {
      this.crashed = true;
    }
  }

  cashOut() {
    if (this.crashed || this.cashedOut) return false;
    this.cashedOut = true;
    return true;
  }
}
