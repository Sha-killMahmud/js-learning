for (var i = 0; i < 5; i++) 
{
    setTimeout(() => console.log("var i =", i), 1000);
}

for (let i = 0; i < 5; i++)
{
    setTimeout(() => console.log("let i =", i), 1000);
}

for (var i = 0; i < 5; i++)
{
    (function(x)
    {
        setTimeout(() => console.log('IIFE i =', x), 3000);
    })(i);
}