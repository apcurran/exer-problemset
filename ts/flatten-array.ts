type NestedArray = (number | null | undefined | NestedArray)[];

export function flatten(values: NestedArray): number[] {
    const items: readonly unknown[] = values;

    return items.flat(Infinity).filter(function numsOnly(value: unknown): value is number {
        return Number.isFinite(value);
    });
}

const arr = [0, 2, [[2, 3], 8, [[100]], undefined, [[undefined]]], -2];
console.log(flatten(arr));
// [0, 2, 2, 3, 8, 100, -2]
