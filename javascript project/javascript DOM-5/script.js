let random = parseInt(Math.random()*100 +1);
const  submit =document.querySelector('#subm');
const  userInput =document.querySelector('#guessfield');
const  guessSlot =document.querySelector('.guesses');
const  remaining =document.querySelector('.lastresult');
const  lowOrHi =document.querySelector('.lowOrHi');
const  startOver =document.querySelector('.resultParas');

const p =document.createElement('p');
let prevGuess = [];
let numGuess =1;
let playGame =true;

if(playGame){
    submit.addEventListener('click' , function(e){
        e.preventDefault();
        const guess= parseInt(userInput.value);
        validateGuess(guess);
    })
}
function validateGuess(guess){//to validate input is right or not
 if(isNan(guess)){
     alert('Please enter the a vaild number');
 }else if(guess <1){
     alert('Please enter the a number more then 1');
 }else if(guess >100){
     alert('Please enter a number less than 100');
 }else{
    prevGuess.push(guess);
    if(numGuess === 11){
     displayGuess(guess);
     displayMessage(`Game over ,Random number was ${random}`);
     endGame();
    }else{
        displayGuess(guess);
        checkGuess(guess);
    }
 }
}
function checkGuess(guess){ //check if input is equal to random value then print winner or(low ,high)value
 if(guess === random){
    displayMessage('You guessed it right');
    endGame();
 }else if(guess < random){
    displayMessage('Number is Too low');
 }else if(guess > random){
    displayMessage('Number is Too high');
 }
}
function displayGuess(guess){//it is used to clear for next input and also update the previous input
 userInput.value ="";
 guessSlot.innerHTML += `${guess},  `;
 numGuess++;
 remaining.innerHTML = `${11 - numGuess}`;
}

function displayMessage(message){//here  as it is print
  lowOrHi.innerHTML= `<h2>${message}</h2>`;  

}
function endGame(){
  userInput.value ='';
  userInput.setAttribute('disabled', '' );
  p.classList.add('button');
  p.innerHTML =`<h2 id="newGame">Start new Game</h2>`;
  startOver.appendChild(p);
  playGame =false;
  newGame();
}
function newGame(){
 const newGamebutton = document.querySelector('#newGame');
 newGamebutton.addEventListener('click' , function(e){
  random = parseInt(Math.random()*100 +1);
  prevGuess = [];
  newGess =1;
  guessSlot.innerHTML ='';
  remaining.innerHTML= `${11 - newGuess}`;
  userInput.removeAttribute('disabled');
  startOver.removeChild(p);
    playGame =true;
 })
}
