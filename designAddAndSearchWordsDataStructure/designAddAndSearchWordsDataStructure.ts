
class WordDictionary {
	root: Array<WordDictionary> = []
	isWord: boolean = false

	constructor() {
		//this.root = new WordDictionary()
	}

	addWord(word: string): void {
		let cur: WordDictionary = this
		for (const char of word) {
			const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.root[idx]) {
				cur.root[idx] = new WordDictionary()
			}
			cur = cur.root[idx]
		}
		cur.isWord = true
	}

	search(word: string): boolean {
		let cur: WordDictionary = this
		for (let i = 0; i < word.length; i++) {
			const char = word[i]
			if (char == '.') {
				for (let j = 0; j < 26; j++) {
					const found = cur.root[j]?.search(word.slice(i + 1))
					if (found) return true
				}
				return false
			}
			const idx = char.charCodeAt(0) - 'a'.charCodeAt(0)
			if (!cur.root[idx]) return false
			cur = cur.root[idx]
		}
		return cur.isWord ?? false
	}
}

/**
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */