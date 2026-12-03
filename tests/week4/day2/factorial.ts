/*Classroom Assignment: Factorial Calculation
Learning Objective:
Understand and apply basic programming constructs in TypeScript to compute the factorial of a 
non-negative integer using iterative methods.
Expected Completion Time:
Best Case: 15 min
Average Case: 20 min
Assignment Details:
Create a TypeScript program that defines a function to compute the factorial of a given nonnegative integer using a loop (iterative approach).
Assignment Requirements:
1. Write a function named `factorial` that accepts an argument `n`, which is a non-negative integer, 
and returns its factorial.
2. Include a check to ensure that the factorial is not computed for negative numbers. If a negative 
number is passed, the function should throw an error.
3. Use a loop to compute the factorial. Initialize a result variable and multiply it by each integer 
from 2 up to `n`.
4. Include example calls to the `factorial` function with different integers to demonstrate the 
function’s functionality. Include at least one example where an error is thrown due to a negative 
input.
Expected Outcome:
Upon completion, you should be able to:
- Understand the concept of loops and conditionals in TypeScript.
- Demonstrate the calculation of factorial for various inputs, handling both valid and invalid cases.*/


function factorial(n: number): number {

    if (n < 0) {// checking the enagtive number 
        throw new Error("Factorial is not defined for negative numbers");
    }

    let result = 1;// start with 1 because if ww use 0 then evry value multiplication ebcomes 0 

    for (let i = 2; i <= n; i++) {  
         //Why start from 2? Because multiplying by 1 does not change the result.
         // 2<=5, 3<=5, 4<=5, 5<=5
         //1*2=2, 2*3=6, 6*4=24, 24*5=120
        result = result * i;
    }

    return result;
}

// Example calls
console.log(factorial(0));// 2<=0 is false so result remains 1
console.log(factorial(1));//2<=1 is false so resu;t remains 1
console.log(factorial(5));
console.log(factorial(7));
console.log(factorial(10));

// Negative number example
console.log(factorial(-3));