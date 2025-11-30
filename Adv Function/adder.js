function createAdder(num) 
{
    return function(x) 
    {
        return x + num;
    };
}

let add5 = createAdder(5);
let add10 = createAdder(10);

console.log(add5(2));
console.log(add10(2));  