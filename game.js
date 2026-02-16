const velocity = 1;

const config = {
    type: Phaser.AUTO,
    width:24*16,
    height: 20*16,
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

    this.load.spritesheet('player', 'assets/entities/player.png', {frameWidth: 32, frameHeight: 48});
    this.load.spritesheet('player2', 'assets/entities/player2.png', {frameWidth: 17, frameHeight: 27});

    this.load.spritesheet('overworld_tileset', 'assets/tileset/overworld_tileset.png', {frameWidth: 16, frameHeight: 16});

}

function create(){

    this.physics.world.setBounds(0, 0, config.width, config.height);

    this.player = this.physics.add.sprite( 32, 32, 'player')
    .setScale(0.5)
    .setOrigin(0, 0)
    .setCollideWorldBounds(true);

    this.inputs = this.input.keyboard.addKeys('W,A,S,D');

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
}




function update(){

    if( this.inputs.D.isDown ){
        this.player.x += velocity;
        this.player.anims.play('player-walk-right', true);
    }
    else if( this.inputs.A.isDown ){
        this.player.x -= velocity;
        this.player.anims.play('player-walk-left', true);
    }
    else if( this.inputs.W.isDown ){
        this.player.y -= velocity;
        this.player.anims.play('player-walk-up', true);
    }
    else if( this.inputs.S.isDown ){
        this.player.y += velocity;
        this.player.anims.play('player-walk-down', true);
    }
else{
    this.player.anims.stop();
    }
}