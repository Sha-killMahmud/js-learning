const prompt = require('prompt-sync')({ sigint: true });

let secret = Math.floor(Math.random() * 20) + 1;
let guess = 0;

while (guess !== secret)
{
    guess = Number(prompt("Guess the number between 1 and 20: "));
    if (guess > secret)
    {
        console.log("Too high! Try again.");
    }
    else if (guess < secret)
    {
        console.log("Too low! Try again.");
    }
}
console.log("Congratulations! You guessed the number " + secret + " correctly.");
