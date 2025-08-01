let title = document.querySelector('.title');
let turn = 'X';
let squares = [];

function end(num1, num2, num3) {
  title.innerHTML = `${squares[num1]} is the winner!`;
  document.getElementById('item' + num1).style.background = '#000';
  document.getElementById('item' + num2).style.background = '#000';
  document.getElementById('item' + num3).style.background = '#000';

  setInterval(() => { title.innerHTML += '.'; }, 1000);
  setTimeout(() => { location.reload(); }, 2000);
}

function winner() {
  for (let i = 1; i < 10; i++) {
    squares[i] = document.getElementById('item' + i).innerHTML;
  }

  const winCombos = [
    [1,2,3], [4,5,6], [7,8,9],
    [1,4,7], [2,5,8], [3,6,9],
    [1,5,9], [3,5,7]
  ];

  for (const [a, b, c] of winCombos) {
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      end(a, b, c);
      return;
    }
  }
}

function game(id) {
  let element = document.getElementById(id);
  if (element.innerHTML === '') {
    element.innerHTML = turn;
    turn = (turn === 'X') ? 'O' : 'X';
    title.innerHTML = turn + "'s Turn";
    winner();
  }
}
