import Phaser from 'phaser';
import { MainScene } from './scenes/MainScene.js';

const config = {
  type: Phaser.CANVAS,
  width: 800,
  height: 800,
  parent: 'game-container',
  backgroundColor: '#1a1a2e',
  scene: [MainScene]
};

new Phaser.Game(config);