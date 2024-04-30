import '@astrojs/internal-helpers/path';
import 'cookie';
import 'kleur/colors';
import './chunks/astro_C5W1YVv-.mjs';
import 'clsx';
import { compile } from 'path-to-regexp';

if (typeof process !== "undefined") {
  let proc = process;
  if ("argv" in proc && Array.isArray(proc.argv)) {
    if (proc.argv.includes("--verbose")) ; else if (proc.argv.includes("--silent")) ; else ;
  }
}

function getRouteGenerator(segments, addTrailingSlash) {
  const template = segments.map((segment) => {
    return "/" + segment.map((part) => {
      if (part.spread) {
        return `:${part.content.slice(3)}(.*)?`;
      } else if (part.dynamic) {
        return `:${part.content}`;
      } else {
        return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
    }).join("");
  }).join("");
  let trailing = "";
  if (addTrailingSlash === "always" && segments.length) {
    trailing = "/";
  }
  const toPath = compile(template + trailing);
  return (params) => {
    const path = toPath(params);
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware(_, next) {
      return next();
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes
  };
}

const manifest = deserializeManifest({"adapterName":"@astrojs/netlify","routes":[{"file":"404.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"never"}}},{"file":"about/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"never"}}},{"file":"rss.xml","links":[],"scripts":[],"styles":[],"routeData":{"route":"/rss.xml","isIndex":false,"type":"endpoint","pattern":"^\\/rss\\.xml$","segments":[[{"content":"rss.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/rss.xml.ts","pathname":"/rss.xml","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"never"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"never"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"never"}}}],"site":"https://www.lfreiredev.com","base":"/","trailingSlash":"never","compressHTML":true,"componentMetadata":[["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/[...blog]/[...page].astro",{"propagation":"in-tree","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/[...blog]/[category]/[...page].astro",{"propagation":"in-tree","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/[...blog]/[tag]/[...page].astro",{"propagation":"in-tree","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/[...blog]/index.astro",{"propagation":"in-tree","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/index.astro",{"propagation":"in-tree","containsHead":true}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/404.astro",{"propagation":"none","containsHead":true}],["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/utils/blog.ts",{"propagation":"in-tree","containsHead":false}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/components/widgets/BlogLatestPosts.astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astrojs-ssr-virtual-entry",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/[...blog]/[...page]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/[...blog]/[category]/[...page]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/[...blog]/[tag]/[...page]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/[...blog]/index@_@astro",{"propagation":"in-tree","containsHead":false}],["/home/lfreiredev/Projects/Personal/lfreiredev/src/pages/rss.xml.ts",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/rss.xml@_@ts",{"propagation":"in-tree","containsHead":false}]],"renderers":[],"clientDirectives":[["idle","(()=>{var i=t=>{let e=async()=>{await(await t())()};\"requestIdleCallback\"in window?window.requestIdleCallback(e):setTimeout(e,200)};(self.Astro||(self.Astro={})).idle=i;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var s=(i,t)=>{let a=async()=>{await(await i())()};if(t.value){let e=matchMedia(t.value);e.matches?a():e.addEventListener(\"change\",a,{once:!0})}};(self.Astro||(self.Astro={})).media=s;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var l=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=l;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astrojs-manifest":"manifest_RiEk2yLa.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"chunks/generic_BJxGiNiB.mjs","\u0000@astro-page:src/pages/404@_@astro":"chunks/404_D4F-3ibN.mjs","\u0000@astro-page:src/pages/about@_@astro":"chunks/about_Hdl9XXxj.mjs","\u0000@astro-page:src/pages/rss.xml@_@ts":"chunks/rss_I_bI52N9.mjs","\u0000@astro-page:src/pages/[...blog]/[category]/[...page]@_@astro":"chunks/_.._D5PrIHBR.mjs","\u0000@astro-page:src/pages/[...blog]/[tag]/[...page]@_@astro":"chunks/_.._D_VNP8vR.mjs","\u0000@astro-page:src/pages/[...blog]/[...page]@_@astro":"chunks/_.._e0S8DFY4.mjs","\u0000@astro-page:src/pages/index@_@astro":"chunks/index_D5Aio1t3.mjs","\u0000@astro-page:src/pages/[...blog]/index@_@astro":"chunks/index_BWAMG1Lf.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/assets/images/app-store.png":"chunks/app-store_BbuEF06c.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/assets/images/default.png":"chunks/default_CiX3VM0H.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/assets/images/google-play.png":"chunks/google-play_EfwJOF0Q.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/assets/images/hero-image.png":"chunks/hero-image_CEB-fLe_.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/embracing-remote-work.md?astroContentCollectionEntry=true":"chunks/embracing-remote-work_CxwEYXGi.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-1.md?astroContentCollectionEntry=true":"chunks/guide-to-getting-started-in-software-development-1_uNMu0FmH.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-2.md?astroContentCollectionEntry=true":"chunks/guide-to-getting-started-in-software-development-2_BszkZe3h.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/embracing-remote-work.md?astroPropagatedAssets":"chunks/embracing-remote-work_DP9KmKff.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-1.md?astroPropagatedAssets":"chunks/guide-to-getting-started-in-software-development-1_B3nxH88k.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-2.md?astroPropagatedAssets":"chunks/guide-to-getting-started-in-software-development-2_DodnvzPz.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/embracing-remote-work.md":"chunks/embracing-remote-work_kSAHoyIH.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-1.md":"chunks/guide-to-getting-started-in-software-development-1_CEXGseso.mjs","/home/lfreiredev/Projects/Personal/lfreiredev/src/content/post/guide-to-getting-started-in-software-development-2.md":"chunks/guide-to-getting-started-in-software-development-2_B4s2xm58.mjs","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/headshot_compressed.Ccw5pVHc.jpg","/_astro/favicon.CGiRCjPI.ico","/_astro/app-store.t3tG4Jz3.png","/_astro/default.CCImU4VL.png","/_astro/google-play.ISTMcpLO.png","/_astro/apple-touch-icon.DHIlG7dp.png","/_astro/favicon.vp_fBu0c.svg","/_astro/maven-pro-vietnamese-wght-normal.Bz20eGKl.woff2","/_astro/maven-pro-latin-ext-wght-normal.C94BkXBa.woff2","/_astro/maven-pro-latin-wght-normal.DCE_iT-r.woff2","/_astro/hero-image.DwIC_L_T.png","/_astro/_page_.7nx_IVWT.css","/_headers","/robots.txt","/decapcms/config.yml","/decapcms/index.html","/404.html","/about/index.html","/rss.xml","/index.html"],"buildFormat":"directory"});

export { manifest };
