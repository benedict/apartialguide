import { chmodSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Runs scripts/deploy-told.sh with a stand-in for `gh` that writes down what it was asked, one line
 * a call, and answers `issue list` with the open issue's number, if there is one.
 */
function told(outcome: string, openIssue = '', refuse = '') {
	const dir = mkdtempSync(join(tmpdir(), 'told-'));
	const log = join(dir, 'log');
	writeFileSync(
		join(dir, 'gh'),
		`#!/usr/bin/env bash
printf '%s\\n' "\${*//$'\\n'/ }" >> "${log}"
[ -n "${refuse}" ] && [ "$1 $2" = "${refuse}" ] && exit 1
[ "$1 $2" = 'issue list' ] && echo "${openIssue}"
exit 0
`
	);
	chmodSync(join(dir, 'gh'), 0o755);
	const run = spawnSync('bash', ['scripts/deploy-told.sh', outcome], {
		encoding: 'utf8',
		env: {
			...process.env,
			PATH: `${dir}:${process.env.PATH}`,
			RUN_URL: 'https://example.test/runs/7',
			COMMIT: 'abc1234def',
			TELL: 'inventa'
		}
	});
	return {
		status: run.status,
		asked: existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n') : []
	};
}

const did = (asked: string[], what: string) => asked.filter((a) => a.startsWith(what));

describe('a deploy that fails', () => {
	it('opens an issue, given to someone, that links to the run and names the commit', () => {
		const { status, asked } = told('failed');
		expect(status).toBe(0);
		const [made] = did(asked, 'issue create');
		expect(made).toContain('--assignee inventa');
		expect(made).toContain('--label deploy-failed');
		expect(made).toContain('https://example.test/runs/7');
		expect(made).toContain('abc1234def');
	});

	it('adds to the issue already open, rather than opening one for every push', () => {
		const { asked } = told('failed', '41');
		expect(did(asked, 'issue create')).toEqual([]);
		expect(did(asked, 'issue comment 41')).toHaveLength(1);
		expect(did(asked, 'issue comment 41')[0]).toContain('https://example.test/runs/7');
	});

	it('closes the issue once a deploy works again', () => {
		const { asked } = told('worked', '41');
		expect(did(asked, 'issue close 41')).toHaveLength(1);
	});

	it('says nothing when a deploy works and none had failed', () => {
		const { status, asked } = told('worked');
		expect(status).toBe(0);
		expect(asked.map((a) => a.split(' ').slice(0, 2).join(' '))).toEqual(['issue list']);
	});

	it('fails itself, loudly, when the issue cannot be opened or the outcome is not one it knows', () => {
		expect(told('failed', '', 'issue create').status).not.toBe(0);
		expect(told('failed', '', 'issue list').status).not.toBe(0);
		expect(told('perhaps').status).not.toBe(0);
	});
});

describe('the Deploy workflow', () => {
	const deploy = readFileSync('.github/workflows/deploy.yml', 'utf8');
	const job = deploy.match(/^ {2}told:\n(?:(?: {4}.*)?\n)+/m)?.[0] ?? '';

	it('tells of a failure in the build or in either deploy, on main alone, and never of a run cancelled by a newer push', () => {
		expect(job).toContain('needs: [build, netlify, pages]');
		expect(job).toContain("if: ${{ !cancelled() && github.ref == 'refs/heads/main' }}");
		expect(job).toContain("contains(needs.*.result, 'failure')");
		expect(job).toContain('scripts/deploy-told.sh failed');
		expect(job).toContain('scripts/deploy-told.sh worked');
	});

	it('may write issues in that job alone', () => {
		expect(job).toMatch(/permissions:\n\s+contents: read\n\s+issues: write\n/);
		expect(deploy.match(/issues: write/g)).toHaveLength(1);
	});
});
