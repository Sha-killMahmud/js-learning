const calculator = (num1, num2, operation) => 
{
    if (operation === 'add')
        return num1 + num2;
    else if (operation === 'subtract')
        return num1 - num2;
    else if (operation === 'multiply')
        return num1 * num2;
    else if (operation === 'divide')
        return num1 / num2;
    else
        return 'Invalid operation';
};

console.log('Addition: ' + calculator(10, 5, 'add'));
console.log('Subtraction: ' + calculator(10, 5, 'subtract'));
console.log('Multiplication: ' + calculator(10, 5, 'multiply'));
console.log('Division: ' + calculator(10, 5, 'divide'));
console.log('Modulus: ' + calculator(10, 5, 'modulus'));