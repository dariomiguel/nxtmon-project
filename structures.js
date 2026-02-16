//Árboles
//Partes
const TREE_PARTS ={
    topLeft: 15,
    topRight: 14,
    middleLeft: 29,
    middleRight: 30,  
    bottomLeft: 39,
    bottomRight: 38,
    
    continuosTopBottomLeft: 21,
    continuosTopBottomRight: 22,
}
//Tipos de árboles
export const TREE_TYPES = {
    normal:[
        [TREE_PARTS.topRight, TREE_PARTS.topLeft],
        [TREE_PARTS.middleRight, TREE_PARTS.middleLeft],
        [TREE_PARTS.bottomRight, TREE_PARTS.bottomLeft]
    ],
    continuos: [
        [TREE_PARTS.continuosTopBottomRight, TREE_PARTS.continuosTopBottomLeft],
        [TREE_PARTS.middleRight, TREE_PARTS.middleLeft],
        [TREE_PARTS.continuosTopBottomRight, TREE_PARTS.continuosTopBottomLeft]
    ], 
    continuosUp:[
        [TREE_PARTS.continuosTopBottomRight, TREE_PARTS.continuosTopBottomLeft], 
        [TREE_PARTS.middleRight, TREE_PARTS.middleLeft],
        [TREE_PARTS.bottomRight, TREE_PARTS.bottomLeft],
    ],
    continuosDown:[
        [TREE_PARTS.topRight, TREE_PARTS.topLeft],
        [TREE_PARTS.middleRight, TREE_PARTS.middleLeft],
        [TREE_PARTS.continuosTopBottomRight, TREE_PARTS.continuosTopBottomLeft]
    ]
}

export function placeStructure(layer, x, y, structure) {
    for (let row = 0; row < structure.length; row++) {
        for (let col = 0; col < structure[row].length; col++) {
            layer.putTileAt(structure[row][col], x + col, y + row);
        }
    }
}