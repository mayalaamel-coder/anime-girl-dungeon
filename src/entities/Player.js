/**
 * Player Entity - Anime Girl Dungeon
 * Visual kawaii dengan lingkaran pink dan mata besar
 */

export class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        this.gridX = x;
        this.gridY = y;
        this.targetX = x;
        this.targetY = y;
        
        // Stats
        this.level = 1;
        this.hp = 10;
        this.maxHp = 10;
        this.attack = 3;
        this.experience = 0;
        
        // Visual properties
        this.size = 28; // Grid size 32px, player 28px
        this.color = 0xffb6c1; // Baby Pink
        this.eyeColor = 0x000000;
        this.isMoving = false;
        
        // Create visual representation
        this.createVisual();
        
        // Animation properties
        this.bounceOffset = 0;
        this.animationSpeed = 0.1;
    }
    
    createVisual() {
        // Container untuk grouping graphics
        this.container = this.scene.add.container(
            this.gridX * 32 + 16, 
            this.gridY * 32 + 16
        );
        
        // Body (lingkaran pink)
        this.body = this.scene.add.graphics();
        this.drawBody();
        
        // Mata kiri
        this.leftEye = this.scene.add.graphics();
        this.leftEye.x = -6;
        this.leftEye.y = -4;
        this.drawEye(this.leftEye);
        
        // Mata kanan
        this.rightEye = this.scene.add.graphics();
        this.rightEye.x = 6;
        this.rightEye.y = -4;
        this.drawEye(this.rightEye);
        
        // Highlight mata (kawaii effect)
        this.leftHighlight = this.scene.add.circle(-8, -6, 2, 0xffffff, 0.8);
        this.rightHighlight = this.scene.add.circle(4, -6, 2, 0xffffff, 0.8);
        
        // Blush (pipi merah muda)
        this.leftBlush = this.scene.add.circle(-10, 2, 3, 0xff69b4, 0.3);
        this.rightBlush = this.scene.add.circle(10, 2, 3, 0xff69b4, 0.3);
        
        // Smile
        this.mouth = this.scene.add.graphics();
        this.drawMouth();
        
        // Add semua ke container
        this.container.add([
            this.body, 
            this.leftEye, 
            this.rightEye,
            this.leftHighlight,
            this.rightHighlight,
            this.leftBlush,
            this.rightBlush,
            this.mouth
        ]);
        
        // Set depth untuk proper rendering
        this.container.setDepth(10);
    }
    
    drawBody() {
        this.body.clear();
        
        // Body utama (lingkaran)
        this.body.fillStyle(this.color, 1);
        this.body.fillCircle(0, 0, this.size / 2);
        
        // Outline
        this.body.lineStyle(2, 0xff91a4, 1); // Darker pink outline
        this.body.strokeCircle(0, 0, this.size / 2);
        
        // Inner glow effect
        this.body.fillStyle(0xffffff, 0.2);
        this.body.fillCircle(-4, -4, this.size / 3);
    }
    
    drawEye(eye) {
        eye.clear();
        
        // Eye background (putih)
        eye.fillStyle(0xffffff, 1);
        eye.fillEllipse(0, 0, 8, 10);
        
        // Pupil (hitam)
        eye.fillStyle(this.eyeColor, 1);
        eye.fillCircle(0, 1, 3);
        
        // Eye shine
        eye.fillStyle(0xffffff, 0.8);
        eye.fillCircle(-1, -1, 1);
    }
    
    drawMouth() {
        this.mouth.clear();
        this.mouth.lineStyle(2, 0x000000, 1);
        this.mouth.beginPath();
        this.mouth.arc(0, 6, 4, 0, Math.PI);
        this.mouth.strokePath();
    }
    
    update() {
        // Update bounce animation
        this.bounceOffset += this.animationSpeed;
        const bounceY = Math.sin(this.bounceOffset) * 2;
        
        // Smooth movement
        if (this.gridX !== this.targetX || this.gridY !== this.targetY) {
            this.isMoving = true;
            
            const currentX = this.container.x;
            const currentY = this.container.y;
            const targetX = this.targetX * 32 + 16;
            const targetY = this.targetY * 32 + 16;
            
            // Easing movement
            const newX = Phaser.Math.Interpolation.Linear([currentX, targetX], 0.2);
            const newY = Phaser.Math.Interpolation.Linear([currentY, targetY], 0.2);
            
            this.container.setPosition(newX, newY + bounceY);
            
            // Check if reached target
            if (Math.abs(newX - targetX) < 1 && Math.abs(newY - targetY) < 1) {
                this.gridX = this.targetX;
                this.gridY = this.targetY;
                this.container.setPosition(targetX, targetY + bounceY);
                this.isMoving = false;
            }
        } else {
            // Idle bounce
            this.container.y = this.gridY * 32 + 16 + bounceY;
        }
        
        // Eye blinking animation (random)
        if (Math.random() < 0.005) {
            this.blinkEyes();
        }
    }
    
    blinkEyes() {
        // Scale down eyes for blink effect
        this.scene.tweens.add({
            targets: [this.leftEye, this.rightEye],
            scaleY: 0.1,
            duration: 100,
            yoyo: true,
            ease: 'Power2'
        });
    }
    
    move(dx, dy, dungeon) {
        if (this.isMoving) return false;
        
        const newX = this.gridX + dx;
        const newY = this.gridY + dy;
        
        // Check boundaries
        if (newX < 0 || newX >= dungeon.width || newY < 0 || newY >= dungeon.height) {
            return false;
        }
        
        // Check walls
        if (dungeon.grid[newY][newX] === '#') {
            return false;
        }
        
        // Check enemies
        const enemy = this.scene.getEnemyAt(newX, newY);
        if (enemy) {
            this.attackEnemy(enemy);
            return true;
        }
        
        // Valid move
        this.targetX = newX;
        this.targetY = newY;
        
        // Add happy bounce effect
        this.happyBounce();
        
        return true;
    }
    
    happyBounce() {
        this.scene.tweens.add({
            targets: this.container,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 150,
            yoyo: true,
            ease: 'Bounce'
        });
    }
    
    attackEnemy(enemy) {
        // Attack animation
        this.scene.tweens.add({
            targets: this.container,
            x: this.container.x + (enemy.x - this.gridX) * 8,
            y: this.container.y + (enemy.y - this.gridY) * 8,
            duration: 100,
            yoyo: true,
            ease: 'Power2',
            onComplete: () => {
                enemy.takeDamage(this.attack);
                
                // Show damage text
                this.showDamageText(enemy.x * 32 + 16, enemy.y * 32 + 16, this.attack);
            }
        });
    }
    
    showDamageText(x, y, damage) {
        const text = this.scene.add.text(x, y, `-${damage}`, {
            fontSize: '16px',
            color: '#ff0000',
            fontFamily: 'Comic Sans MS',
            stroke: '#ffffff',
            strokeThickness: 2
        });
        
        text.setOrigin(0.5);
        text.setDepth(20);
        
        this.scene.tweens.add({
            targets: text,
            y: y - 30,
            alpha: 0,
            duration: 1000,
            ease: 'Power2',
            onComplete: () => {
                text.destroy();
            }
        });
    }
    
    takeDamage(damage) {
        this.hp -= damage;
        
        // Damage flash effect
        this.scene.tweens.add({
            targets: this.container,
            alpha: 0.3,
            duration: 100,
            yoyo: true,
            repeat: 3
        });
        
        // Sad expression
        this.showSadExpression();
        
        if (this.hp <= 0) {
            this.die();
        }
        
        return this.hp > 0;
    }
    
    showSadExpression() {
        // Ubah mulut jadi sedih
        this.mouth.clear();
        this.mouth.lineStyle(2, 0x000000, 1);
        this.mouth.beginPath();
        this.mouth.arc(0, 10, 4, Math.PI, 0);
        this.mouth.strokePath();
        
        // Kembalikan ke senyum setelah 1 detik
        this.scene.time.delayedCall(1000, () => {
            this.drawMouth();
        });
    }
    
    heal(amount) {
        this.hp = Math.min(this.hp + amount, this.maxHp);
        
        // Heal effect
        const healEffect = this.scene.add.circle(
            this.container.x, 
            this.container.y, 
            40, 
            0x00ff00, 
            0.3
        );
        
        this.scene.tweens.add({
            targets: healEffect,
            scaleX: 2,
            scaleY: 2,
            alpha: 0,
            duration: 800,
            ease: 'Power2',
            onComplete: () => healEffect.destroy()
        });
    }
    
    gainExperience(amount) {
        this.experience += amount;
        
        // Level up check
        const expNeeded = this.level * 10;
        if (this.experience >= expNeeded) {
            this.levelUp();
        }
    }
    
    levelUp() {
        this.level++;
        this.maxHp += 5;
        this.hp = this.maxHp; // Full heal
        this.attack += 2;
        this.experience = 0;
        
        // Level up effect
        const levelUpText = this.scene.add.text(
            this.container.x, 
            this.container.y - 40, 
            `LEVEL UP! ${this.level}`, {
            fontSize: '20px',
            color: '#ffd700',
            fontFamily: 'Comic Sans MS',
            stroke: '#ffffff',
            strokeThickness: 3
        });
        
        levelUpText.setOrigin(0.5);
        levelUpText.setDepth(20);
        
        this.scene.tweens.add({
            targets: levelUpText,
            y: levelUpText.y - 50,
            alpha: 0,
            scaleX: 1.5,
            scaleY: 1.5,
            duration: 2000,
            ease: 'Power2',
            onComplete: () => levelUpText.destroy()
        });
        
        // Sparkle effect
        this.createSparkleEffect();
    }
    
    createSparkleEffect() {
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const sparkle = this.scene.add.star(
                this.container.x,
                this.container.y,
                5, 10, 5, 0xffd700, 1
            );
            
            sparkle.setDepth(15);
            
            this.scene.tweens.add({
                targets: sparkle,
                x: this.container.x + Math.cos(angle) * 60,
                y: this.container.y + Math.sin(angle) * 60,
                alpha: 0,
                rotation: Math.PI * 2,
                duration: 1500,
                ease: 'Power2',
                onComplete: () => sparkle.destroy()
            });
        }
    }
    
    die() {
        // Death animation
        this.scene.tweens.add({
            targets: this.container,
            rotation: Math.PI * 2,
            scaleX: 0,
            scaleY: 0,
            alpha: 0,
            duration: 1000,
            ease: 'Power2',
            onComplete: () => {
                this.scene.gameOver();
            }
        });
    }
    
    getGridPosition() {
        return { x: this.gridX, y: this.gridY };
    }
    
    destroy() {
        if (this.container) {
            this.container.destroy();
        }
    }
}