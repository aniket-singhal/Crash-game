// src/view/GameView.ts
import * as PIXI from 'pixi.js';

export class GameView {
  app: PIXI.Application;
  rocket: PIXI.Sprite;
  multiplierText: PIXI.Text;
  resultText: PIXI.Text;
  cashOutButton: PIXI.Graphics;
  buttonText: PIXI.Text;

  constructor(app: PIXI.Application) {
    this.app = app;

    // Rocket sprite
    this.rocket = PIXI.Sprite.from('rocket.png'); // replace with your asset
    this.rocket.anchor.set(0.5);
    this.rocket.x = app.screen.width / 2;
    this.rocket.y = app.screen.height - 150;
    app.stage.addChild(this.rocket);

    // Multiplier text
    this.multiplierText = new PIXI.Text('1.00x', {
      fontSize: 60,
      fill: 0xffffff,
      fontWeight: 'bold',
    });
    this.multiplierText.anchor.set(0.5);
    this.multiplierText.x = app.screen.width / 2;
    this.multiplierText.y = 100;
    app.stage.addChild(this.multiplierText);

    // Result text
    this.resultText = new PIXI.Text('', {
      fontSize: 36,
      fill: 0xff4444,
    });
    this.resultText.anchor.set(0.5);
    this.resultText.x = app.screen.width / 2;
    this.resultText.y = 180;
    app.stage.addChild(this.resultText);

    // Cash Out button
    this.cashOutButton = new PIXI.Graphics();
    this.cashOutButton.beginFill(0x00ff00);
    this.cashOutButton.drawRoundedRect(0, 0, 200, 60, 15);
    this.cashOutButton.endFill();
    this.cashOutButton.x = app.screen.width / 2 - 100;
    this.cashOutButton.y = app.screen.height - 100;
    this.cashOutButton.eventMode = 'static';
    this.cashOutButton.cursor = 'pointer';
    app.stage.addChild(this.cashOutButton);

    this.buttonText = new PIXI.Text('CASH OUT', {
      fontSize: 28,
      fill: 0x000000,
      fontWeight: 'bold',
    });
    this.buttonText.anchor.set(0.5);
    this.buttonText.x = this.cashOutButton.x + 100;
    this.buttonText.y = this.cashOutButton.y + 30;
    app.stage.addChild(this.buttonText);
  }

  update(multiplier: number) {
    this.multiplierText.text = multiplier.toFixed(2) + 'x';
    this.rocket.y = this.app.screen.height - 150 - multiplier * 10; // rocket ascends
  }

  showCrash(crashPoint: number) {
    this.resultText.text = `💥 Crashed at ${crashPoint.toFixed(2)}x`;
    this.cashOutButton.tint = 0x555555;
  }

  showCashOut(multiplier: number) {
    this.resultText.style.fill = 0x00ff00;
    this.resultText.text = `✅ Cashed out at ${multiplier.toFixed(2)}x`;
    this.cashOutButton.tint = 0x555555;
  }
}
