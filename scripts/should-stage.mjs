import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';

const { name, version } = JSON.parse(readFileSync('package.json', 'utf8'));

async function shouldStage() {
	if (process.env.RELEASE_EVENT_NAME === 'push') {
		const before = process.env.RELEASE_BEFORE_SHA;
		if (!before || !/^[a-f0-9]{40}$/i.test(before) || /^0+$/.test(before)) {
			throw new Error('Cannot determine the previous main commit for staging');
		}

		const previous = JSON.parse(
			execFileSync('git', ['show', `${before}:package.json`], {
				encoding: 'utf8'
			})
		);
		if (previous.version === version) {
			console.log(`Version unchanged (${version}); not staging again.`);
			return false;
		}
	} else if (process.env.RELEASE_EVENT_NAME !== 'workflow_dispatch') {
		throw new Error('Unexpected release workflow event');
	}

	// Changesets may return publish mode for an already-published version without a Git tag.
	// Check the exact public registry version before attempting a new stage.
	const response = await fetch(
		`https://registry.npmjs.org/${encodeURIComponent(name)}/${encodeURIComponent(version)}`,
		{ signal: AbortSignal.timeout(30_000) }
	);
	if (response.status === 404) {
		console.log(`${name}@${version} is not published; staging is eligible.`);
		return true;
	}
	if (!response.ok) {
		throw new Error(`Registry version check failed: HTTP ${response.status}`);
	}
	const manifest = await response.json();
	if (manifest.name !== name || manifest.version !== version) {
		throw new Error('Unexpected registry version response');
	}
	console.log(`${name}@${version} is already published; not staging.`);
	return false;
}

appendFileSync(process.env.GITHUB_OUTPUT, `eligible=${await shouldStage()}\n`);
