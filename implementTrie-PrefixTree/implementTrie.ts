class Trie {
	trie: Array<Trie> = []
	isWord: boolean = false
	constructor() {

	}

	insert(word: string): void {
		let cur: Trie = this
		for (let i = 0; i < word.length; i++) {
			const idx = word[i].charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.trie[idx]) {
				cur.trie[idx] = new Trie()
			}
			cur = cur.trie[idx]

		}
		cur.isWord = true
	}

	search(word: string): boolean {
		let cur: Trie = this
		for (const char of word) {
			const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.trie[idx]) return false
			cur = cur.trie[idx]
		}
		return cur.isWord
	}

	startsWith(prefix: string): boolean {
		let cur: Trie = this
		for (const char of prefix) {
			const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.trie[idx]) return false
			cur = cur.trie[idx]
		}
		return true
	}
}

/**
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */