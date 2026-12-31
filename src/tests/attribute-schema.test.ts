import { html, svg } from 'property-information';
import { expect, it } from 'vitest';
import { toElementAttributes } from '../lib/utils';

it('uses spaces for token arrays without separator flags', () => {
	expect(
		toElementAttributes({ ariaRelevant: ['additions', 'text'] }, false)
	).toEqual({
		'aria-relevant': 'additions text'
	});
});

it('only applies aliases from the current namespace', () => {
	expect(toElementAttributes({ strokeWidth: 2 }, false)).toEqual({
		strokeWidth: 2
	});
	expect(toElementAttributes({ htmlFor: 'label' }, true)).toEqual({
		htmlFor: 'label'
	});
});

it('keeps HTML data attributes distinct from SVG datatype', () => {
	const props = { dataType: 'example' };
	expect(toElementAttributes(props, false)).toEqual({ 'data-type': 'example' });
	expect(toElementAttributes(props, true)).toEqual({ datatype: 'example' });
});

it.each([html, svg])(
	'matches HAST property names and separators for $space',
	(schema) => {
		const tokens = ['one', 'two'];
		for (const [key, info] of Object.entries(schema.property)) {
			const expected = info.commaSeparated ? 'one, two' : 'one two';
			expect(
				toElementAttributes({ [key]: tokens }, schema === svg),
				key
			).toEqual({
				[info.attribute]: expected
			});
		}
	}
);
