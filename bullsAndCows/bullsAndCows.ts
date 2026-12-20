function getHint(secret: string, guess: string): string {
	const digits = Array(10).fill(0)

	let nBulls = 0
	let nCows = 0
	for (let i = 0; i < secret.length; i++) {
		const s = Number(secret[i])
		const g = Number(guess[i])
		if (secret[i] == guess[i]) {
			nBulls++
		} else {
			//  1  [3]    s
			//  1  [2]  g     
			// digits[s]++, digits[g] --, digits[2] == -1 

			// 1 3 [2] 
			// 1 2   
			// next time found digits[2] == -1,
			// 	 		indicating 2 existed before
			//
			// 1 3 2
			// 1 2 [3]
			// then found digits[g] > 0...
			if (digits[s] < 0) nCows++
			if (digits[g] > 0) nCows++
			digits[s]++
			digits[g]--
		}

	}
	return `${nBulls}A${nCows}B`
};