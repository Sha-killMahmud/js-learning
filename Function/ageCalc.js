const getAgeCategory = birthYear => 
{
    let age = 2025 - birthYear;
    if (age < 13)
        return "kid";
    else if (age >= 13 && age < 20)
        return "teenager";
    else if (age >= 20 && age < 65)
        return "adult";
    else
        return "senior citizen";
};

console.log("You are a " + getAgeCategory(2015));
console.log("You are a " + getAgeCategory(2008));
console.log("You are a " + getAgeCategory(1995));
console.log("You are a " + getAgeCategory(1950));