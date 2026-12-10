function diffWaysToCompute(expression: string): number[] {
    if (expression == String(Number(expression))) return [Number(expression)]
    const result: number[] = []

    // 2 *    3    -  1
    //  split1            => [2] * diif('3-1')
    //           split2  =>  diff('2*3') - [1]
    for (let index = 0; index < expression.length; index++) {
        const char = expression[index]
        if (char == '+' || char == '*' || char == '-') {
            const leftVals = diffWaysToCompute(expression.slice(0, index))
            const rightVals = diffWaysToCompute(expression.slice(index + 1))
            for (const i of leftVals) {
                for (const j of rightVals) {
                    if (char === '+') result.push(i + j)
                    if (char === '-') result.push(i - j)
                    if (char === '*') result.push(i * j)
                }
            }
        }
    }

    return result
};