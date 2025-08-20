//Task 1
//Create 4 functions: add, subtract, multiply, divide. Each takes two number and returns a number.
function add(a: number, b: number): number {
    return a + b;
}

console.log(add(5, 5));

function subtract(a: number, b: number): number {
    return a - b;
}

console.log(subtract(5, 5));

function multiply(a: number, b: number): number {
    return a * b;
}

console.log(multiply(5, 5));

function divide(a: number, b: number): number {
    if (b === 0) { //проверяем деление на 0
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}

console.log(divide(5, 5));

//Task 2
//Create an interface Operation with fields: name: string, symbol: string, operate: (a: number, b: number) => number.
interface Operation {
    name: string,
    symbol: string,
    operate: (a: number, b: number) => number
}

const addition: Operation = {
    name: "Add",
    symbol: "+",
    operate: (a, b) => a + b //функция возвращает сумму a и b
}
console.log(addition.operate(10, 5)); //вызываем функцию operate, которая возвращает сумму, внутри объекта

//Task 3
// Make an array of type Operation[] with at least 4 operations (+, −, *, /).
const operations: Operation[] = [
    {
        name: "Addition",
        symbol: "+",
        operate: (a, b) => a + b,
    },
    {
        name: "Subtract",
        symbol: "-",
        operate: (a, b) => a - b,
    },
    {
        name: "Multiply",
        symbol: "*",
        operate: (a, b) => a * b,
    },
    {
        name: "Divide",
        symbol: "/",
        operate: (a, b) => {
            if (b === 0) {
                throw new Error("Division by zero");
            }
            return a / b;
        },
    }
]
operations.forEach(operations => { //делаем перебор маччива и выводим каждый результат
    console.log(operations.operate(10, 5))
})

//Task 4
// Write a function calculate(opSymbol: string, a: number, b: number): number
// that finds the operation by symbol and executes it.
// If not found – print "Unknown operation" and return NaN.
function calculate(opSymbol: string, a: number, b: number): number { //функция принимает три аргумента и возвращает число
    const operation= operations.find(operation => //в массиве operations ищем первый объект, у которого поле symbol равно opSymbol
        operation.symbol === opSymbol);
    if (!operation) {
        console.log("Unknown operation");
        return NaN;
    }
    return operation.operate(a, b);
}
console.log(calculate("+",5,5))