// src/controller/GameController.ts
import * as PIXI from 'pixi.js';
import { GameModel } from '../model/GameModel';
import { GameView } from '../view/GameView';

export class GameController {
  model: GameModel;
  view: GameView;
  app: PIXI.Application;

  constructor(app: PIXI.Application) {
    this.app = app;
    this.model = new GameModel();
    this.view = new GameView(app);

    // Handle Cash Out click
    this.view.cashOutButton.on('pointerdown', () => this.handleCashOut());

    // Game loop
    this.app.ticker.add(() => this.update());
  }

  update() {
    if (this.model.crashed) return;

    this.model.update();
    this.view.update(this.model.multiplier);

    if (this.model.crashed) {
      this.view.showCrash(this.model.crashPoint);
    }
  }

  handleCashOut() {
    if (this.model.cashOut()) {
      this.view.showCashOut(this.model.multiplier);
    }
  }
}
