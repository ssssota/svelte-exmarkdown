import * as attributes from './attributes.generated.js';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import type { Snippet } from 'svelte';
import { unified, type Plugin as UnifiedPlugin } from 'unified';
import type {
	Component,
	ComponentsMap,
	HastNode,
	HastProperties,
	Parser,
	Plugin,
	UnistNode
} from './types';

export const nonNullable = <T>(value: T | null | undefined) => value != null;

const camelToKebab = (str: string) =>
	str.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const createSchema = (
	specific: typeof attributes.html | typeof attributes.svg
) => {
	const names = new Map<string, string>();
	const comma = new Set<string>();
	for (const data of [attributes.shared, specific]) {
		for (const [key, name] of Object.entries(data.aliases))
			names.set(key.toLowerCase(), name);
		for (const name of data.dashed.split(' '))
			names.set(name.replaceAll('-', ''), name);
		for (const name of data.lower.split(' ')) names.set(name, name);
		for (const name of data.comma) comma.add(name);
	}
	return { names, comma };
};

const html = createSchema(attributes.html);
const svg = createSchema(attributes.svg);

const normalizeRendererProps = (node: HastNode) => {
	if (node.type === 'element' && node.properties) {
		const { properties } = node;
		const { className } = properties;
		if (Array.isArray(className) || typeof className === 'string') {
			properties.class = Array.isArray(className)
				? className.join(' ')
				: className;
			delete properties.className;
		}

		for (const key of Object.keys(properties)) {
			if (!key.startsWith('aria')) continue;
			const attribute = html.names.get(key.toLowerCase()) ?? camelToKebab(key);
			if (attribute === key) continue;
			properties[attribute] = properties[key];
			delete properties[key];
		}
	}
	node.children?.forEach(normalizeRendererProps);
};

const rehypeNormalizeRendererProps: UnifiedPlugin = () => (node: UnistNode) =>
	normalizeRendererProps(node as HastNode);

const dataAttribute = (key: string) => {
	if (!/^data[\w.:][-\w.:]*$/i.test(key)) return key;
	const suffix = key.slice(4);
	if (/-[a-z]/.test(suffix)) return key;
	return 'data-' + camelToKebab(suffix).replace(/^-/, '');
};

export const toElementAttributes = (
	properties: HastProperties | undefined,
	isSvg: boolean
) => {
	if (!properties) return;
	const { names, comma } = isSvg ? svg : html;
	return Object.fromEntries(
		Object.entries(properties).map(([key, value]) => {
			const name = names.get(key.toLowerCase()) ?? dataAttribute(key);
			if (Array.isArray(value))
				value = value.join(comma.has(name) ? ', ' : ' ');
			if (name.startsWith('data-') && value === true) value = '';
			return [name, value];
		})
	);
};

export const createParser = (
	plugins: Pick<Plugin, 'remarkPlugin' | 'rehypePlugin'>[]
): Parser => {
	const processor = unified()
		.use(remarkParse)
		.use(plugins.map((plugin) => plugin.remarkPlugin).filter(nonNullable))
		.use(remarkRehype, { allowDangerousHtml: true })
		.use(plugins.map((plugin) => plugin.rehypePlugin).filter(nonNullable))
		.use(rehypeNormalizeRendererProps);
	return (md: string) => processor.runSync(processor.parse(md), md);
};

export const resolveComponent = (
	map: ComponentsMap,
	tagName: string,
	circularCheck: string[] = []
): Component | SnippetRenderer | string | null => {
	if (circularCheck.includes(tagName)) {
		circularCheck.push(tagName);
		throw new Error(
			`Circular dependency detected: ${circularCheck.join(' -> ')}`
		);
	}
	const component = map[tagName];
	if (typeof component === 'string') {
		return resolveComponent(map, component, [...circularCheck, tagName]);
	}
	if (component === null) return null;
	if (component === undefined) return tagName;
	return component;
};

export const getComponentsFromPlugins = (
	plugins: Pick<Plugin, 'renderer'>[]
) => {
	return plugins
		.map((plugin) => plugin.renderer)
		.filter(nonNullable)
		.reduce((acc, cur) => ({ ...acc, ...cur }), {});
};

/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element
 */
// prettier-ignore
const htmlTags = [
	// Main root
	'html',
	// Document metadata
	'base','head','link','meta','style','title',
	// Sectioning root
	'body',
	// Content sectioning
	'address','article','aside','footer','header','h1','h2','h3','h4','h5','h6','hgroup','main','nav','section','search',
	// Text content
	'blockquote','dd','div','dl','dt','figcaption','figure','hr','li','menu','ol','p','pre','ul',
	// Inline text semantics
	'a','abbr','b','bdi','bdo','br','cite','code','data','dfn','em','i','kbd','mark','q','rp','rt','ruby','s','samp','small','span','strong','sub','sup','time','u','var','wbr',
	// Image and multimedia
	'area','audio','img','map','track','video',
	// Embedded content
	'embed','iframe','object','picture','portal','source',
	// SVG and MathML
	'svg','math',
	// Scripting
	'canvas','noscript','script',
	// Demarcating edits
	'del','ins','caption','col','colgroup',
	// Table content
	'table','tbody','td','tfoot','th','thead','tr',
	// Forms
	'button','datalist','fieldset','form','input','label','legend','meter','optgroup','option','output','progress','select','textarea',
	// Interactive elements
	'details','dialog','summary',
	// Web Components
	'slot','template',
	// Obsolete and deprecated elements
	'acronym','big','center','content','dir','font','frame','frameset','image','marquee','menuitem','nobr','noembed','noframes','param','plaintext','rb','rtc','shadow','strike','tt','xmp'
] as const;

/**
 * https://developer.mozilla.org/en-US/docs/Web/SVG/Element#svg_elements_a_to_z
 * Excluding html tags
 */
// prettier-ignore
export const svgTags = [
	/* 'a',  */'animate', 'animateMotion', 'animateTransform',
	'circle', 'clipPath',
	'defs', 'desc',
	'ellipse',
	'feBlend', 'feColorMatrix', 'feComponentTransfer', 'feComposite', 'feConvolveMatrix', 'feDiffuseLighting', 'feDisplacementMap', 'feDistantLight', 'feDropShadow', 'feFlood', 'feFuncA', 'feFuncB', 'feFuncG', 'feFuncR', 'feGaussianBlur', 'feImage', 'feMerge', 'feMergeNode', 'feMorphology', 'feOffset', 'fePointLight', 'feSpecularLighting', 'feSpotLight', 'feTile', 'feTurbulence', 'filter', 'foreignObject',
	'g',
	'hatch', 'hatchpath',
	/* 'image', */
	'line', 'linearGradient',
	'marker', 'mask', 'metadata', 'mpath',
	'path', 'pattern', 'polygon', 'polyline',
	'radialGradient', 'rect',
	/* 'script',  */'set', 'stop', /* 'style',  */'svg', 'switch', 'symbol',
	'text', 'textPath', /* 'title',  */'tspan',
	'use',
	'view'
] as const;
const htmlAndSvgTags = [...htmlTags, ...svgTags];

export type Tag = (typeof htmlAndSvgTags)[number];
export const allowlist = (tags: Tag[]): Plugin => ({
	renderer: Object.fromEntries(
		htmlAndSvgTags
			.filter((tag) => !tags.includes(tag))
			.map((tag) => [tag, null])
	)
});
export const denylist = (tags: Tag[]): Plugin => ({
	renderer: Object.fromEntries(tags.map((tag) => [tag, null]))
});

export const snippetRendererMarker = Symbol.for('snippetRenderer');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SnippetRenderer<T = any> = Snippet<[T]> & {
	[snippetRendererMarker]: true;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const snippetRenderer = <T extends Record<string, any>>(
	snippet: Snippet<[T]>
): SnippetRenderer<T> => {
	const renderer = snippet as SnippetRenderer<T>;
	renderer[snippetRendererMarker] = true;
	return renderer;
};
