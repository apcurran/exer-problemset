export function toRna(str: string): string {
    let dnaToRnaTranslation = new Map<string, string>([
        ["G", "C"],
        ["C", "G"],
        ["T", "A"],
        ["A", "U"],
    ]);

    let result = "";

    for (let char of str) {
        const translatedChar = dnaToRnaTranslation.get(char);

        if (translatedChar === undefined) {
            throw new Error("Invalid input DNA.");
        }

        result += translatedChar;
    }

    return result;
}

console.log(toRna("C")); // "G"
console.log(toRna("ACGTGGTCTTAA")); // "UGCACCAGAAUU"
console.log(toRna("U")); // "Invalid input DNA."
