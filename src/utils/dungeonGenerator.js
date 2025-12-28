/**
 * Binary Space Partitioning (BSP) Dungeon Generator
 * Membuat dungeon dengan grid 25x25 menggunakan algoritma BSP
 */

export class DungeonGenerator {
    constructor(width = 25, height = 25) {
        this.width = width;
        this.height = height;
        this.grid = [];
        this.rooms = [];
        this.corridors = [];
        this.enemies = [];
        this.playerStart = null;
    }

    generate() {
        // Inisialisasi grid dengan walls
        this.initializeGrid();
        
        // Mulai BSP dari area penuh
        const rootNode = new BSPTree(1, 1, this.width - 2, this.height - 2);
        this.splitBSP(rootNode, 0);
        
        // Buat ruangan di setiap leaf node
        this.createRooms(rootNode);
        
        // Hubungkan ruangan dengan koridor
        this.connectRooms(rootNode);
        
        // Tempatkan player dan musuh
        this.placeEntities();
        
        return {
            grid: this.grid,
            rooms: this.rooms,
            corridors: this.corridors,
            enemies: this.enemies,
            playerStart: this.playerStart
        };
    }

    initializeGrid() {
        this.grid = Array(this.height).fill().map(() => 
            Array(this.width).fill('#') // '#' = wall
        );
    }

    splitBSP(node, depth) {
        const MAX_DEPTH = 4;
        const MIN_SIZE = 6;
        
        if (depth >= MAX_DEPTH || node.width < MIN_SIZE * 2 || node.height < MIN_SIZE * 2) {
            return;
        }

        // Pilih arah split (horizontal atau vertical)
        const splitHorizontally = node.width > node.height ? false : 
                                 node.height > node.width ? true : 
                                 Math.random() < 0.5;

        if (splitHorizontally) {
            // Split horizontal
            const maxSplit = node.height - MIN_SIZE;
            const splitPoint = MIN_SIZE + Math.floor(Math.random() * (maxSplit - MIN_SIZE));
            
            node.left = new BSPTree(node.x, node.y, node.width, splitPoint);
            node.right = new BSPTree(node.x, node.y + splitPoint, node.width, node.height - splitPoint);
        } else {
            // Split vertical
            const maxSplit = node.width - MIN_SIZE;
            const splitPoint = MIN_SIZE + Math.floor(Math.random() * (maxSplit - MIN_SIZE));
            
            node.left = new BSPTree(node.x, node.y, splitPoint, node.height);
            node.right = new BSPTree(node.x + splitPoint, node.y, node.width - splitPoint, node.height);
        }

        // Rekursif split child nodes
        this.splitBSP(node.left, depth + 1);
        this.splitBSP(node.right, depth + 1);
    }

    createRooms(node) {
        if (!node.left && !node.right) {
            // Ini adalah leaf node, buat ruangan
            const roomSize = {
                width: Math.max(3, node.width - 2),
                height: Math.max(3, node.height - 2)
            };
            
            const roomPos = {
                x: node.x + Math.floor(Math.random() * (node.width - roomSize.width)),
                y: node.y + Math.floor(Math.random() * (node.height - roomSize.height))
            };

            // Carve room
            for (let y = roomPos.y; y < roomPos.y + roomSize.height; y++) {
                for (let x = roomPos.x; x < roomPos.x + roomSize.width; x++) {
                    if (x >= 1 && x < this.width - 1 && y >= 1 && y < this.height - 1) {
                        this.grid[y][x] = '.'; // '.' = floor
                    }
                }
            }

            // Simpan informasi ruangan
            const room = {
                x: roomPos.x,
                y: roomPos.y,
                width: roomSize.width,
                height: roomSize.height,
                centerX: roomPos.x + Math.floor(roomSize.width / 2),
                centerY: roomPos.y + Math.floor(roomSize.height / 2)
            };
            
            this.rooms.push(room);
            node.room = room;
        } else {
            // Rekursif ke child nodes
            if (node.left) this.createRooms(node.left);
            if (node.right) this.createRooms(node.right);
        }
    }

    connectRooms(node) {
        if (!node.left || !node.right) return;

        const leftRoom = this.getDeepestRoom(node.left);
        const rightRoom = this.getDeepestRoom(node.right);

        if (leftRoom && rightRoom) {
            this.createCorridor(leftRoom.centerX, leftRoom.centerY, 
                              rightRoom.centerX, rightRoom.centerY);
        }

        this.connectRooms(node.left);
        this.connectRooms(node.right);
    }

    getDeepestRoom(node) {
        if (!node.left && !node.right) {
            return node.room;
        }
        
        if (node.left) {
            const leftRoom = this.getDeepestRoom(node.left);
            if (leftRoom) return leftRoom;
        }
        
        if (node.right) {
            const rightRoom = this.getDeepestRoom(node.right);
            if (rightRoom) return rightRoom;
        }
        
        return null;
    }

    createCorridor(x1, y1, x2, y2) {
        // Create L-shaped corridor
        const corridor1 = [];
        const corridor2 = [];

        // Horizontal part
        const startX = Math.min(x1, x2);
        const endX = Math.max(x1, x2);
        for (let x = startX; x <= endX; x++) {
            if (x >= 1 && x < this.width - 1) {
                this.grid[y1][x] = '.';
                corridor1.push({ x, y: y1 });
            }
        }

        // Vertical part
        const startY = Math.min(y1, y2);
        const endY = Math.max(y1, y2);
        for (let y = startY; y <= endY; y++) {
            if (y >= 1 && y < this.height - 1) {
                this.grid[y][x2] = '.';
                corridor2.push({ x: x2, y });
            }
        }

        this.corridors.push([...corridor1, ...corridor2]);
    }

    placeEntities() {
        if (this.rooms.length === 0) return;

        // Tempatkan player di ruangan pertama
        const firstRoom = this.rooms[0];
        this.playerStart = {
            x: firstRoom.centerX,
            y: firstRoom.centerY
        };

        // Tempatkan musuh di ruangan berbeda (minimal 3)
        const enemyCount = Math.max(3, Math.min(5, this.rooms.length - 1));
        const availableRooms = this.rooms.slice(1); // Exclude first room

        for (let i = 0; i < enemyCount && i < availableRooms.length; i++) {
            const room = availableRooms[i];
            const enemyX = room.x + 1 + Math.floor(Math.random() * (room.width - 2));
            const enemyY = room.y + 1 + Math.floor(Math.random() * (room.height - 2));
            
            this.enemies.push({
                x: enemyX,
                y: enemyY,
                type: Math.random() < 0.5 ? '🥦' : '🥕',
                hp: 2,
                maxHp: 2
            });
        }
    }

    // Utility method untuk mendapatkan floor tiles
    getFloorTiles() {
        const floors = [];
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.grid[y][x] === '.') {
                    floors.push({ x, y });
                }
            }
        }
        return floors;
    }
}

/**
 * BSP Tree Node
 */
class BSPTree {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.left = null;
        this.right = null;
        this.room = null;
    }
}

/**
 * Dungeon Cell Types
 */
export const CellType = {
    WALL: '#',
    FLOOR: '.',
    PLAYER: '@',
    ENEMY: 'E'
};