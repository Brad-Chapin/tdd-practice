    export const capitalize = function (str) {
        if (str === "" || typeof str === "number"){
            return "";
        }
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    export const reverseString = function (str) {
        if (typeof str === "number") {
            str = str.toString();
        }
        return str.split("").reverse().join("");
    };

        export const calculator = {
            add : function (a,b) {
                    if (typeof a === "string"){
                a = parseFloat(a);
            }
                    if (typeof b === "string") {
                b = parseFloat(b);
            }
            if (isNaN(a) || isNaN(b)) return "Not numbers."
                return a + b},
            subtract : function (a,b) {
                    if (typeof a === "string"){
                a = parseFloat(a);
            }
                    if (typeof b === "string") {
                b = parseFloat(b);
            }
            if (isNaN(a) || isNaN(b)) return "Not numbers."
                return a - b},
            multiply : function (a,b) {
                    if (typeof a === "string"){
                a = parseFloat(a);
            }
                    if (typeof b === "string") {
                b = parseFloat(b);
            }
            if (isNaN(a) || isNaN(b)) return "Not numbers."
                return a * b},
            divide : function (a,b) {
                    if (typeof a === "string"){
                a = parseFloat(a);
            }
                    if (typeof b === "string") {
                b = parseFloat(b);
            }
            if (isNaN(a) || isNaN(b)) return "Not numbers."
                return parseFloat((a/b).toFixed(3))}
        };

export const ceasarCipher = (str, shift, decrypt = false) => {
  let normalizedShift = shift % 26;
  if (decrypt) {
    normalizedShift = (26 - normalizedShift) % 26;
  }

  return [...str]
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + normalizedShift) % 26) + 65);
      }

      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + normalizedShift) % 26) + 97);
      }
      return char;
    })
    .join('');
};

export const analyzeArray = function (arr) {
    const analysis = {};
    newArr = arr.sort((a,b) => a - b);
    const total = arr.reduce((acc, curr) => acc + curr);
    const average = total/arr.length;

    analysis.average = average;
    analysis.length = arr.length;
    analysis.min = newArr[0];
    analysis.max = newArr[newArr.length - 1];
    return analysis;
};

