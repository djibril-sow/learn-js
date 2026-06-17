// script.js
// Sample JavaScript code for learning.

function greet(name) {
  return `Hello, ${name}!`;
}

const userName = 'Djibril';
const message = greet(userName);
console.log(message);
const messageEl = document.getElementById('message');
if (messageEl) {
  messageEl.textContent = message;
}
var visitorName = prompt("What's your name : " )
console.log(visitorName)
var isCoolWithIt = confirm("Are you ok with it?" )
console.log(isCoolWithIt )
function decodeColor(code) {
  switch(code) {
    case 1: console.log('Red'); break;
      case 2: console.log('Yellow'); break;
      case 3: console.log('Green'); break;
    default: console.log ('Unknown code')
      
  }
}
// appel
decodeColor (1) //Red
decodeColor (2) //Yellow
decodeColor (3) //Green
decodeColor (9) //Unknown code
function decodeColor(code) {
  const colors = {
    1: 'Red',
    2: 'Yellow',
    3: 'Green'
  };

  console.log(colors[code] || 'Unknown code');
}
function calculerMoyenne(math, anglais, francais) {
  return (math + anglais + francais) / 3;
}

console.log(calculerMoyenne(18, 12, 13));