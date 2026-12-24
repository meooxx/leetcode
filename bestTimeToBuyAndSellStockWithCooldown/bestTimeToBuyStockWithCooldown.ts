function maxProfit(prices: number[]): number {

	let hold = -prices[0]
	let sell = 0
	let presell = 0
	for (let i = 0; i < prices.length; i++) {
		// hold stock only if preday is cooldown, so 
		// we can only use prepre earned 
		const nextHold = Math.max(hold, presell - prices[i])

		const nextSell = Math.max(sell, hold + prices[i])
		hold = nextHold
		presell = sell
		sell = nextSell
	}
	return sell
};