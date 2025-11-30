function factorial(n)
{
    let result = 1;
    for (let i = 1; i <= n; i++)
    {
        result *= i;
    }
    return result;
}

console.log("Factorial of 5 is: " + factorial(5));
console.log("Factorial of 7 is: " + factorial(7));