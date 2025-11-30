const findMax = (a, b, c) =>
{
    if (a >= b && a >= c)
        return a;
    else if (b >= a && b >= c)
        return b;
    else
        return c;
};

console.log("Max of 15, 20, 10 is: " + findMax(15, 20, 10));

