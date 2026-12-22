import assert from "node:assert/strict";
import { test } from "node:test";
import { buildObsidUrl } from "./link.ts";

test("builds the documented URL", () => {
	assert.equal(
		buildObsidUrl("MyVault", "Projects/Ideas.md"),
		"https://obsid.net/?vault=MyVault&file=Projects%2FIdeas"
	);
});

test("encodes characters that chat apps cut off or treat as formatting", () => {
	assert.equal(
		buildObsidUrl("V", "It's *big*! (draft).md"),
		"https://obsid.net/?vault=V&file=It%27s%20%2Abig%2A%21%20%28draft%29"
	);
});

test("only strips a final .md extension", () => {
	const file = (path: string) =>
		new URL(buildObsidUrl("V", path)).searchParams.get("file");
	assert.equal(file("a.md.md"), "a.md");
	assert.equal(file("Release v1.2.md"), "Release v1.2");
	assert.equal(file("Board.canvas"), "Board.canvas");
});

test("vault and file names survive a round trip", () => {
	for (const name of ["Q&A + notes", "Übung #3 50%", "A=B?c", "日本語", "Ideas (draft)"]) {
		const params = new URL(buildObsidUrl(name, `${name}.md`)).searchParams;
		assert.equal(params.get("vault"), name);
		assert.equal(params.get("file"), name);
	}
});
