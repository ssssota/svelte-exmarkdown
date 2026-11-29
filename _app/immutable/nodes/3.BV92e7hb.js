import{$ as e,E as t,F as n,H as r,I as i,J as a,M as o,N as s,O as c,P as l,R as u,W as d,Y as f,Z as p,at as m,c as h,et as g,it as _,l as v,o as y,rt as b,s as x,v as S,w as C,x as w}from"../chunks/CkS2nhg4.js";import{i as T,t as E}from"../chunks/DVMQKzfK.js";import{f as D,s as O,t as k,u as A}from"../chunks/C6lugV7g.js";import{t as j}from"../chunks/tBSyPNRU.js";var M=`# svelte-exmarkdown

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
`,N=c(`<div><label><input type="checkbox"/>HTML</label></div> <div><label><input type="checkbox"/>GFM</label></div> <div><label><input type="checkbox"/>AST</label></div>`,1),P=c(`<pre> </pre>`),F=c(`<h1><!></h1>`),I=c(`<div class="wrapper svelte-1uha8ag"><!> <main class="svelte-1uha8ag"><textarea class="input svelte-1uha8ag"></textarea> <section class="output svelte-1uha8ag"><!></section></main></div>`);function L(c,L){g(L,!0);let R=f(!1),z=f(!0),B=f(!1),V=f(i(M)),H=p(()=>[...u(z)?[D()]:[],...u(R)?[{rehypePlugin:A}]:[],O,k]),U=p(()=>T(u(H)));var W=I(),G=o(W);j(G,{children:(e,r)=>{var i=N(),c=s(i),l=o(c),d=o(l);v(d),_(),m(l),m(c);var f=n(c,2),p=o(f),h=o(p);v(h),_(),m(p),m(f);var g=n(f,2),b=o(g),x=o(b);v(x),_(),m(b),m(g),y(d,()=>u(R),e=>a(R,e)),y(h,()=>u(z),e=>a(z,e)),y(x,()=>u(B),e=>a(B,e)),t(e,i)},$$slots:{default:!0}});var K=n(G,2),q=o(K);r(q);var J=n(q,2),Y=o(J),X=e=>{var n=P(),r=l(n,!0);d(e=>C(r,e),[()=>JSON.stringify(u(U)(u(V)),(e,t)=>e===`position`?void 0:t,`  `)]),t(e,n)},Z=e=>{E(e,{get md(){return u(V)},get plugins(){return u(H)},h1:(e,n=b)=>{let r=p(()=>{let{children:e,style:t,...r}=n();return{children:e,style:t,rest:r}});var i=F();h(i,()=>({style:`border-bottom:1px solid #999;${u(r).style??``}`,...u(r).rest}),void 0,void 0,void 0,`svelte-1uha8ag`);var a=o(i);w(a,()=>u(r).children??b),m(i),t(e,i)},$$slots:{h1:!0}})};S(Y,e=>{u(B)?e(X):e(Z,-1)}),m(J),m(K),m(W),x(q,()=>u(V),e=>a(V,e)),t(c,W),e()}export{L as component};