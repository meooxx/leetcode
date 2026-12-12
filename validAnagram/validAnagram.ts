function isAnagram(s: string, t: string): boolean {
	const map = new Map<string, number>()
	for (const char of s) {
		map.set(char, (map.get(char) || 0) + 1)
	}
	for (const char of t) {
		if (!map.has(char)) return false
		if (map.get(char)! == 0) return false
		map.set(char, map.get(char)! - 1)
		if (map.get(char) === 0) {
			map.delete(char)
		}
	}
	return map.size == 0
};