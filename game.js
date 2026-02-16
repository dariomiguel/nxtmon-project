import { TREE_TYPES, placeStructure } from "./structures.js";

const velocity = 1;

const widthPalletTownInTiles = 24;
const heightPalletTownInTiles = 20;
const tileSize = 16;

//configuracion del juego
const config = {
    type: Phaser.AUTO,
    width:widthPalletTownInTiles*tileSize,//240
    height:heightPalletTownInTiles*tileSize,//160
    backgroundColor: '#fff',
    parent: 'game',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
        }
    },
    scene:{
        preload,
        create,
        update
    }
}

new Phaser.Game(config);

function preload(){

    //Personajes
    this.load.spritesheet('player', 'assets/entities/player.png', {frameWidth: 32, frameHeight: 48});
    this.load.spritesheet('player2', 'assets/entities/player2.png', {frameWidth: 17, frameHeight: 27});

    //Fondo
    this.load.spritesheet('overworld_tileset', 'assets/tileset/overworld_tileset.png', {frameWidth: 16, frameHeight: 16});
}

function create(){
    //Limites del mundo
    this.physics.world.setBounds(0, 0, widthPalletTownInTiles*tileSize, heightPalletTownInTiles*tileSize);

    //Crear el mapa
    this.map = this.make.tilemap({
        tileWidth: 16,
        tileHeight: 16,
        width: widthPalletTownInTiles,
        height: heightPalletTownInTiles
    });

    //Crear las capas del mapa
    const baseGrass = 1;
    const tileset = this.map.addTilesetImage('overworld_tileset', null, 16, 16);
    
    //Llenar el mapa de hierba y colocar algunos arboles
    //Hierba
    const groundLayer = this.map.createBlankLayer('ground', tileset);
    for(let i = 0; i < widthPalletTownInTiles; i++){
        for(let j = 0; j < heightPalletTownInTiles; j++){
            groundLayer.putTileAt(baseGrass, i, j);
        }
    }
    //Árboles
    const treeLayer = this.map.createBlankLayer('tree', tileset);

    for(let i = -1; i < heightPalletTownInTiles; i+=2){
        placeStructure(treeLayer, 0, i, TREE_TYPES.continuos);
    }
    for(let i = -1; i < heightPalletTownInTiles; i+=2){
        placeStructure(treeLayer, widthPalletTownInTiles - 2, i, TREE_TYPES.continuos);
    }
    for(let i =2; i < widthPalletTownInTiles-2; i+=2){
        placeStructure(treeLayer, i, -1, TREE_TYPES.continuosUp);
    }
    for(let i =2; i < widthPalletTownInTiles-2; i+=2){
        placeStructure(treeLayer, i, heightPalletTownInTiles - 1, TREE_TYPES.continuosDown);
    }
    placeStructure(treeLayer, 15, 15, TREE_TYPES.normal);
    
    //Crear el jugador
    this.player = this.physics.add.sprite( 160, 160, 'player')
    .setScale(0.5)
    .setOrigin(0, 0)


    //Configurar la camara
    this.cameras.main.setBounds(0, 0, widthPalletTownInTiles*tileSize, heightPalletTownInTiles*tileSize);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    //Configurar las entradas
    this.inputs = this.input.keyboard.addKeys('W,A,S,D');

    //Animaciones del jugador
    this.isMoving = false;

    this.anims.create({
        key: 'player-walk-right',
        frames: this.anims.generateFrameNumbers('player', {start: 8, end: 11}),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'player-walk-left',
        frames: this.anims.generateFrameNumbers('player', {start: 4, end: 7}),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'player-walk-up',
        frames: this.anims.generateFrameNumbers('player', {start: 12, end: 15}),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'player-walk-down',
        frames: this.anims.generateFrameNumbers('player', {start: 0, end: 3}),
        frameRate: 10,
        repeat: -1
    });

    //Funcion para mover al jugador con colisiones
    this.movePlayer = function(velocityX, velocityY){

        const targetX = this.player.x + velocityX * tileSize;
        const targetY = this.player.y + velocityY * tileSize;

        const tileX = Math.floor(targetX / tileSize);
        const tileY = Math.floor(targetY / tileSize);
        
        const tile = this.map.getTileAt(tileX, tileY, true, 'tree');

        if (tile && tile.collides) return; 

        this.isMoving = true;

        // Un tween es una animación que mueve al jugador a la posición objetivo en un tiempo determinado
        this.tweens.add({
            targets: this.player,
            x: targetX,
            y: targetY,
            duration: 200,
            onComplete: () => this.isMoving = false
        });
    }

    //Colisiones
    this.player.setCollideWorldBounds(true);
    treeLayer.setCollisionByExclusion([-1]);

    this.physics.add.collider(this.player, treeLayer);
}

function update(){

    if (this.isMoving) return;

    let velocityX = 0;
    let velocityY = 0;

    if( this.inputs.D.isDown ){
        velocityX = velocity;
        this.player.anims.play('player-walk-right', true);
    }
    else if( this.inputs.A.isDown ){
        velocityX = -velocity;
        this.player.anims.play('player-walk-left', true);
    }
    else if( this.inputs.S.isDown ){
        velocityY = velocity;
        this.player.anims.play('player-walk-down', true);
    }
    else if( this.inputs.W.isDown ){
        velocityY = -velocity;
        this.player.anims.play('player-walk-up', true);
    }
    else{
        this.player.anims.stop();
        this.isMoving = false;
    }

    if(velocityX !== 0 || velocityY !== 0){
        this.movePlayer.call(this, velocityX, velocityY);
    }
}