export function Fibonacci(quantity, iterator) {
    this.quantity = quantity;
    this[Symbol.iterator] = iterator ?? (function* () {
        let prev = 1;
        let prevPrev = 1;
        let counter = 1;
        while (counter <= this.quantity) {
            if (counter++ <= 2) {
                yield 1;
            } else {
                const current = prev;
                prev = prev + prevPrev;
                prevPrev = current;
                yield prev;
            }
        }
    })
}
