import { capitalize, reverseString, calculator, ceasarCipher, analyzeArray } from "./index.js";

//capitalize
it.skip ("returns a string", () =>{
    const result = capitalize("hello");
    expect(typeof result).toBe("string");
});

it.skip ("returns a capitalized string", () =>{
    const result = capitalize("hello");
    expect(result).toMatch(/^[A-Z]/);
});

it.skip ("capitalizes only the first letter of the string", () => {
    const result = capitalize("hELLO");
    expect (result).toBe("Hello");
});

it.skip ("Does not attempt to parse an empty string.", () => {
    const result = capitalize("");
    expect (result).toBe("");
});

it.skip ("Checks for handling numbers.", () => {
    const result = capitalize(123);
    expect(result).toBe("");
});

//reverseString
it.skip ("Check to see if a string is passed in", () => {
    const result = reverseString("hello");
    expect (typeof result).toBe("string");
});

it.skip ("Checks to see if the string is reversed.", () => {
    const result = reverseString("hello");
    expect(result).toBe("olleh");
});

it.skip ("Correctly parses numbers into strings and reverses them", () => {
    const result = reverseString(1234);
    expect (result).toBe("4321");
});

it.skip ("Correctly parses an empty string.", () => {
    const result = reverseString("");
    expect (result).toBe("");
});

//calculator

it.skip ("It is an object.", () => {
    const result = calculator;
    expect (typeof result).toBe("object");
});

it.skip ("It does simple addition", () => {
    const result = calculator.add(2, 4);
    expect (result).toBe(6);
});

it.skip ("It does simple subtraction", () => {
    const result = calculator.subtract(10, 5);
    expect (result).toBe(5);
});

it.skip ("It does simple multiplication.", () => {
    const result = calculator.multiply(5, 5);
    expect (result).toBe(25);
});

it.skip ("It does simple division and parses the result to 3 decimal places.", () => {
    const result = calculator.divide(2, 3);
    expect (result).toBe(0.667);
});

it.skip ("Correctly parses numbers from a string.", () => {
    const result = calculator.add("2", "4");
    expect (result).toBe(6);
});

it.skip ("Correctly handles a string that is not numbers.", () => {
    const result = calculator.add("booga", "ooga");
    expect (result).toBe("Not numbers.");
});

//ceaserCipher

it.skip ("It returns a string", () => {
    const result = ceasarCipher("testing");
    expect (typeof result).toBe("string");
});

it.skip ("It accepts a string and a shift factor and returns encrypted text", () => {
    const result = ceasarCipher("testing string, WITH CAPS", 5);
    expect (result).toBe("yjxynsl xywnsl, BNYM HFUX");
});

it.skip ("It properly handles numbers and punctuation.", () => {
    const result = ceasarCipher("Testing 123. Anyone listening?", 5);
    expect (result).toBe("Yjxynsl 123. Fsdtsj qnxyjsnsl?");
});

it.skip ("It properly decrypts encrypted text.", () => {
    const result = ceasarCipher("Yjxynsl 123. Fsdtsj qnxyjsnsl?", 5, true);
    expect (result).toBe("Testing 123. Anyone listening?")
});

//analyzeArray

it ("It returns an object", () => {
    const result = analyzeArray([2,7,9,43]);
    expect(typeof result).toBe("object");
});

it ("It correctly determines the length of the array.", () => {
    const result = analyzeArray([1,2,3,4]);
    expect (result.length).toBe(4);
});

it ("It correctly determins the lowest value in the array", () => {
    const result = analyzeArray([1,2,3,4]);
    expect (result.min).toBe(1);
});

it ("It correctly determins the highest value in the array.", () => {
    const result = analyzeArray([1,2,3,4]);
    expect (result.max).toBe(4);
});

it ("It correctly calculates and display the average of the array values", () => {
    const result = analyzeArray([1,2,3,4]);
    expect (result.average).toBe(2.5);
});
