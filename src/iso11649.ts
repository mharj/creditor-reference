const textReg = /^[A-Z]$/u;

function getNum(value: string): number {
	if (textReg.test(value)) {
		const char = value.codePointAt(0);
		if (char === undefined) {
			throw new Error('Invalid character');
		}
		return char - 55;
	}
	return Math.trunc(Number(value));
}

/**
 * Build ISO reference check sum
 * @param {string[] } data - Array of strings
 * @returns {number} Check sum number
 * @throws {Error} data too large
 * @since v0.0.1
 */
export function buildIsoReferenceCheckSum(data: string[]): number {
	if (data.length > 21) {
		throw new Error('data too large');
	}
	const preData = data.concat(['R', 'F', '0', '0']);
	const values = preData.map((value) => getNum(value));
	const parts = values.join('').match(/.{1,7}/gu);
	/* C8 ignore next 3 */
	if (!parts) {
		throw new Error('no parts to calculate');
	}
	return 98 - Math.trunc(Number(parts.reduce((prev, curr) => `${Math.trunc(Number(prev + curr)) % 97}`, '')));
}
