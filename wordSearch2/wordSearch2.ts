class Trie {
	trie: Array<Trie> = []
	isWord: boolean = false
	word: string = ''
	add(w: string) {
		let cur: Trie = this
		for (const char of w) {
			const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.trie[idx]) cur.trie[idx] = new Trie
			cur = cur.trie[idx]
		}
		cur.isWord = true
		cur.word = w
	}
	find(char: string): Trie | null {
		const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
		if (this.trie[idx]) return this.trie[idx]
		return null
	}
}

function findWords(board: string[][], words: string[]): string[] {
	const root = new Trie()

	for (const word of words) {
		root.add(word)
	}
	const answer = new Set<string>()

	const search = (row: number, col: number, trie: Trie | null) => {
		// dont return
		// for example: search oat, oath
		if (trie.isWord) {
			answer.add(trie.word)
		}
		if (trie == null) return ''

		if (row >= board.length || row < 0) return ''
		if (col >= board[0].length || col < 0) return ''
		if (board[row][col] === '#') return ''
		const next = trie.find(board[row][col])
		if (!next) return ''
		const char = board[row][col]
		board[row][col] = '#'
		search(row, col - 1, next)
		search(row, col + 1, next)
		search(row + 1, col, next)
		search(row - 1, col, next)
		board[row][col] = char

	}
	for (let row = 0; row < board.length; row++) {
		for (let col = 0; col < board[0].length; col++) {
			if (root.find(board[row][col])) {
				search(row, col, root)

			}
		}
	}
	return [...answer]
};