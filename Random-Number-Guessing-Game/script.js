// Chances
let chance = 3;

// Welcoming
alert("Welcome to Random Number Guessing Game.\nChoose number from 1-10 (You only have "+ chance + " chances)\nHave a good game...");

// Ask to play
let play = true;
while ( play ) {

  // Computer Side
  let comp = Math.floor(Math.random()*10 + 1);
  console.log(comp);    // If you want to see the answer
  
  // loop by chance
  for ( let i = 1; i <= chance; i++ ) {
    // Player Side
    let player = prompt("Input your guess: ");
    
    // Rules
    result = "";
    if ( player == comp ) {
      result = "RIGHT";
      i = chance;
    
    } else if ( player == null ) {
      result = "null";
      i = chance;

    } else if ( player < comp ) {
      result = ( player < (comp - 2) ) ? "too low":"close";
    
    } else if ( player > comp ) {
      result = ( player > (comp + 2) ) ? "too high":"close";
    
    } else {
      result = "not a number";
    }
    
    // Printing Result
    if ( result == "RIGHT" ) {
      alert("Your guess is " + result +"\nThe number that we're looking for is: " + comp);

    } else if ( i == chance ){
      alert("Your guess is " + result +"\nYour chance is up..." + "\nThe number that we're looking for is: " + comp);
      
    } else {
      alert("Your guess is " + result +"\nYou only have " + (chance - i) + " more chances");

    }
  }

  // Asking if want to play again
  play = confirm("Want to play again?");
}

// Thanks
alert("Thanks for playing with us...");
