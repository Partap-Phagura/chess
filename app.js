/* GM Pro - Chess Logic
   Powered by Chess.js and Chessboard.js
*/

let board = null;
let game = new Chess();
const $status = $('#status');

// 1. Logic for picking up a piece
function onDragStart(source, piece, position, orientation) {
    // Only allow moves if game isn't over
    if (game.game_over()) return false;

    // Only allow the current turn's color to move
    if ((game.turn() === 'w' && piece.search(/^b/) !== -1) ||
        (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
        return false;
    }
}

// 2. Logic for dropping a piece (The "Validation" Step)
function onDrop(source, target) {
    // Check if move is legal
    let move = game.move({
        from: source,
        to: target,
        promotion: 'q' // Always promote to Queen for now
    });

    // If move is illegal, snap the piece back
    if (move === null) return 'snapback';

    updateStatus();
}

// 3. Keep the board in sync with the logic (Handles Castling, En Passant)
function onSnapEnd() {
    board.position(game.fen());
}

// 4. Update the UI Text
function updateStatus() {
    let status = '';
    let moveColor = (game.turn() === 'w') ? 'White' : 'Black';

    if (game.in_checkmate()) {
        status = `Game Over: ${moveColor} is in checkmate.`;
    } else if (game.in_draw()) {
        status = 'Game Over: Draw';
    } else {
        status = `${moveColor} to move`;
        if (game.in_check()) {
            status += ` (Check!)`;
        }
    }

    $status.html(status);
}

// 5. Board Configuration
const config = {
    draggable: true,
    position: 'start',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd,
    pieceTheme: 'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png'
};

// 6. Initialize and make it responsive
board = Chessboard('board', config);
$(window).resize(board.resize);

updateStatus();
