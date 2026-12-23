function maxProfit(prices: number[]): number {

	let hold = -prices[0]
	let sell = 0
	let presell = 0
	for (let i = 0; i < prices.length; i++) {
		const nextHold = Math.max(hold, presell - prices[i])
		const nextSell = Math.max(sell, hold + prices[i])
		hold = nextHold
		presell = sell
		sell = nextSell
	}
	return Math.max(sell, hold)
};