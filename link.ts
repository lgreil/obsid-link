/**
 * Percent-encode a query value, including the characters encodeURIComponent
 * leaves alone. Chat apps and Markdown often drop a trailing ")" or treat
 * "*" and "'" as formatting, which would break the link.
 */
function encodeValue(value: string): string {
	return encodeURIComponent(value).replace(
		/[!'()*]/g,
		(char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
	);
}

export function buildObsidUrl(vaultName: string, filePath: string): string {
	// Strip .md extension to match Obsidian's own deep-link convention
	const file = filePath.replace(/\.md$/, "");
	return `https://obsid.net/?vault=${encodeValue(vaultName)}&file=${encodeValue(file)}`;
}
