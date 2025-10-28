export function Range(from, to) {
    this[Symbol.iterator] = function* () {
        for (let i = from; i <= to; i++) {
            yield i;
        }
    }
}
