import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PICTURES } from '../core/render/easyread';

/**
 * Easy Read's pictures: OpenMoji (CC BY-SA 4.0), kept in static/openmoji with their licence, each
 * by its code point. The page carries them inside, as data URIs, so the single page plays from one
 * file and asks nothing of anyone.
 */
const dir = join('static', 'openmoji');

/** An SVG made small for a data URI: no comments, no runs of space, `#` and `<>` escaped. */
const dataUri = (svg: string) =>
	'data:image/svg+xml,' +
	svg
		.replace(/<!--[^]*?-->/g, '')
		.replace(/\s+/g, ' ')
		.replace(/> </g, '><')
		.trim()
		.replace(/[#%<>"]/g, (c) => encodeURIComponent(c));

/** Every picture Easy Read uses, by its code point, as a data URI. */
export const pictureUris = (): Record<string, string> =>
	Object.fromEntries(
		[...new Set(Object.values(PICTURES))].map((code) => [
			code,
			dataUri(readFileSync(join(dir, `${code}.svg`), 'utf8'))
		])
	);
