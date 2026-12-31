import { cleanup, render } from '@testing-library/svelte/svelte5';
import rehypeRaw from 'rehype-raw';
import { afterEach, expect, it } from 'vitest';
import Markdown from '../lib';
import { gfmPlugin } from '../lib/gfm';
import RenderAstNode from './RenderAstNode.svelte';

afterEach(cleanup);

it('renders GFM footnote attributes and links them to the footnote label', () => {
	const { container, getByRole } = render(Markdown, {
		md: 'Note[^1]\n\n[^1]: The note.',
		plugins: [gfmPlugin()]
	});
	const reference = container.querySelector('a[data-footnote-ref]');
	expect(reference?.getAttribute('data-footnote-ref')).toBe('');
	expect(reference?.getAttribute('aria-describedby')).toBe(
		getByRole('heading', { name: 'Footnotes' }).id
	);
	expect(container.querySelector('section[data-footnotes]')).not.toBeNull();
	expect(
		container.querySelector('a[data-footnote-backref]')?.getAttribute('href')
	).toBe(`#${reference?.id}`);
});

it('renders HTML property names and joins attribute lists with their declared separator', () => {
	const { container, getByRole } = render(Markdown, {
		md: [
			'<label for="x" data-item-id="1" data-123="x" aria-describedby="a b" class="one two">Label</label>',
			'<a href="https://example.com" rel="nofollow noopener">External</a>',
			'<img alt="Example" srcset="small.png 1x, large.png 2x">'
		].join('\n'),
		plugins: [{ rehypePlugin: [rehypeRaw] }]
	});
	const label = container.querySelector('label');
	expect(label?.getAttribute('for')).toBe('x');
	expect(label?.getAttribute('data-item-id')).toBe('1');
	expect(label?.getAttribute('data-123')).toBe('x');
	expect(label?.getAttribute('aria-describedby')).toBe('a b');
	expect(label?.className).toBe('one two');
	expect(getByRole('link').getAttribute('rel')).toBe('nofollow noopener');
	expect(getByRole('img').getAttribute('srcset')).toBe(
		'small.png 1x, large.png 2x'
	);
});

it('renders SVG attribute casing and separators', () => {
	const { container } = render(Markdown, {
		md: '<svg viewBox="0 0 20 20"><path stroke-width="2" stroke-dasharray="1 2" /></svg>',
		plugins: [{ rehypePlugin: [rehypeRaw] }]
	});
	expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe(
		'0 0 20 20'
	);
	expect(container.querySelector('path')?.getAttribute('stroke-width')).toBe(
		'2'
	);
	expect(
		container.querySelector('path')?.getAttribute('stroke-dasharray')
	).toBe('1 2');
});

it('keeps HAST properties available to custom renderers', () => {
	const { container } = render(Markdown, {
		md: '<a href="https://example.com" rel="nofollow noopener" data-item-id="1">Link</a>',
		plugins: [{ rehypePlugin: [rehypeRaw], renderer: { a: RenderAstNode } }]
	});
	const output = container.querySelector('output');
	expect(JSON.parse(output?.textContent ?? '{}').properties).toMatchObject({
		rel: ['nofollow', 'noopener'],
		dataItemId: '1'
	});
});
