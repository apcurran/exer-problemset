/**
 * solution 1
 * time: O(n)
 * space: O(n)
 *
 * @param {string} phrase
 * @returns {string} ex. ASAP
 */
export function parse(phrase) {
    return phrase
        .replace(/'/g, "") // eliminate apostrophes
        .match(/[a-z]+/gi) // match word until hitting space or hyphen
        .map((word) => word[0]) // grab the first letter
        .join("")
        .toUpperCase();
}

console.log(parse("Portable Network Graphics")); // "PNG"
console.log(parse("Halley's Comet")); // "HC"
