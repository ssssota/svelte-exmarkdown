import{$ as e,E,F,H,I,J,M,N,O,P,R,W,Y,Z,at as m,c,et as g,it as _,l,o,rt as b,s,v,w,x}from"../chunks/DQhLpz_b.js";import{i,t}from"../chunks/CrW02ib-.js";import{R as D,U,V,t as A}from"../chunks/DSJWOcyi.js";import{t as j}from"../chunks/B4oO2j3E.js";var y=`# svelte-exmarkdown

[![CI](https://github.com/ssssota/svelte-exmarkdown/actions/workflows/ci.yml/badge.svg)](https://github.com/ssssota/svelte-exmarkdown/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/ssssota/svelte-exmarkdown/branch/main/graph/badge.svg?token=5I9YNJ57R3)](https://codecov.io/gh/ssssota/svelte-exmarkdown)
[![License MIT](https://img.shields.io/npm/l/svelte-exmarkdown)](https://github.com/ssssota/svelte-exmarkdown/blob/main/LICENSE)
<a href="https://flatt.tech/oss/gmo/trampoline" target="_blank"><img src="https://flatt.tech/assets/images/badges/gmo-oss.svg" height="21px"/></a>

Svelte component to render markdown. Dynamic and Extensible.

## Motivation

[svelte-markdown](https://www.npmjs.com/package/svelte-markdown) is a good component package.
However, it is not extensible. You cannot use custom syntax(e.g. KaTeX).

[MDsveX](https://www.npmjs.com/package/mdsvex) is another good package.
However, it is a preprocessor. Not suitable for dynamic rendering.

We need **pluggable** and **dynamic** markdown renderer in svelte like [react-markdown](https://www.npmjs.com/package/react-markdown).

## Usage

\`\`\`svelte
<script>
	import Markdown from 'svelte-exmarkdown';
	let md = $state('# Hello world!');
<\/script>

<textarea bind:value={md}></textarea>
<Markdown {md} />
\`\`\`

with GFM

\`\`\`svelte
<script>
	import Markdown from 'svelte-exmarkdown';
	import { gfmPlugin } from 'svelte-exmarkdown/gfm';
	let md = $state('# Hello world!');
	const plugins = [gfmPlugin()];
<\/script>

<textarea bind:value={md}></textarea>
<Markdown {md} {plugins} />
\`\`\`

## Playground & Documents

https://ssssota.github.io/svelte-exmarkdown
`,C=O(`<div><label><input type="checkbox"/>HTML</label></div> <div><label><input type="checkbox"/>GFM</label></div> <div><label><input type="checkbox"/>AST</label></div>`,1),S=O(`<pre> </pre>`),n=O(`<h1><!></h1>`),T=O(`<div class="wrapper svelte-1uha8ag"><!> <main class="svelte-1uha8ag"><textarea class="input svelte-1uha8ag"></textarea> <section class="output svelte-1uha8ag"><!></section></main></div>`);function L(O,L){g(L,!0);let u=Y(!1),z=Y(!0),B=Y(!1),k=Y(I(y)),r=Z(()=>[...R(z)?[U()]:[],...R(u)?[{rehypePlugin:V}]:[],D,A]),h=Z(()=>i(R(r)));var d=T(),G=M(d);j(G,{children:(e,H)=>{var I=C(),O=N(I),P=M(O),W=M(P);l(W),_(),m(P),m(O);var Y=F(O,2),Z=M(Y),c=M(Z);l(c),_(),m(Z),m(Y);var g=F(Y,2),b=M(g),s=M(b);l(s),_(),m(b),m(g),o(W,()=>R(u),e=>J(u,e)),o(c,()=>R(z),e=>J(z,e)),o(s,()=>R(B),e=>J(B,e)),E(e,I)},$$slots:{default:!0}});var K=F(G,2),q=M(K);H(q);var a=F(q,2),f=M(a),X=e=>{var F=S(),H=P(F,!0);W(e=>w(H,e),[()=>JSON.stringify(R(h)(R(k)),(e,E)=>e===`position`?void 0:E,`  `)]),E(e,F)},p=e=>{t(e,{get md(){return R(k)},get plugins(){return R(r)},h1:(e,F=b)=>{let H=Z(()=>{let{children:e,style:E,...H}=F();return{children:e,style:E,rest:H}});var I=n();c(I,()=>({style:`border-bottom:1px solid #999;${R(H).style??``}`,...R(H).rest}),void 0,void 0,void 0,`svelte-1uha8ag`);var J=M(I);x(J,()=>R(H).children??b),m(I),E(e,I)},$$slots:{h1:!0}})};v(f,e=>{R(B)?e(X):e(p,-1)}),m(a),m(K),m(d),s(q,()=>R(k),e=>J(k,e)),E(O,d),e()}export{L as component};