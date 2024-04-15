import { renderers } from './renderers.mjs';
import { manifest } from './manifest_voWcQk09.mjs';
import * as serverEntrypointModule from '@astrojs/netlify/ssr-function.js';
import { onRequest } from './_noop-middleware.mjs';

const _page0 = () => import('./chunks/generic_BJxGiNiB.mjs');
const _page1 = () => import('./chunks/404_CU4vhja7.mjs');
const _page2 = () => import('./chunks/about_DOizSBSu.mjs');
const _page3 = () => import('./chunks/rss_B138maUo.mjs');
const _page4 = () => import('./chunks/_.._EF_h_nRT.mjs');
const _page5 = () => import('./chunks/_.._BdlojZ-W.mjs');
const _page6 = () => import('./chunks/_.._D2ScbLdT.mjs');
const _page7 = () => import('./chunks/index_DpxN27Xd.mjs');
const _page8 = () => import('./chunks/index_BMvwoznl.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/about.astro", _page2],
    ["src/pages/rss.xml.ts", _page3],
    ["src/pages/[...blog]/[category]/[...page].astro", _page4],
    ["src/pages/[...blog]/[tag]/[...page].astro", _page5],
    ["src/pages/[...blog]/[...page].astro", _page6],
    ["src/pages/index.astro", _page7],
    ["src/pages/[...blog]/index.astro", _page8]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    renderers,
    middleware: onRequest
});
const _args = {
    "middlewareSecret": "c6484401-b1a6-4131-8227-606af252b3d3"
};
const _exports = serverEntrypointModule.createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
