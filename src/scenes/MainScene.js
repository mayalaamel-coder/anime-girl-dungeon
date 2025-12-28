import Phaser from 'phaser';

export class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  create() {
    this.add.rectangle(0, 0, 800, 800, 0x1a1a2e).setOrigin(0);
    this.add.text(50, 50, 'Anime Girl Dungeon', {
      fontSize: '28px',
      color: '#ffffff'
    });
    this.add.text(50, 100, 'Build version (mobile safe)', {
      fontSize: '16px',
      color: '#cccccc'
    });
  }
}