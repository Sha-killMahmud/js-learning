const celToFar = c => (c * 9/5) + 32;
const farToCel = f => (f - 32) * 5/9;

console.log('25°C is ' + celToFar(25) + '°F');
console.log('77°F is ' + farToCel(77) + '°C');

