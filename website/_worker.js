const PRODUCTION_HOSTS = new Set(["swiftx-app.com", "www.swiftx-app.com"]);

function canonicalUrl(requestUrl) {
  const url = new URL(requestUrl);
  let changed = false;

  if (PRODUCTION_HOSTS.has(url.hostname)) {
    if (url.protocol !== "https:") {
      url.protocol = "https:";
      changed = true;
    }
    if (url.hostname !== "swiftx-app.com") {
      url.hostname = "swiftx-app.com";
      changed = true;
    }
  }

  const path = url.pathname;
  if (path === "/index.html") {
    url.pathname = "/";
    changed = true;
  } else if (path.endsWith("/index.html")) {
    url.pathname = path.slice(0, -"index.html".length) || "/";
    changed = true;
  } else if (path.endsWith(".html") && path !== "/404.html") {
    url.pathname = path.slice(0, -".html".length) || "/";
    changed = true;
  }

  return changed ? url : null;
}

export default {
  async fetch(request, env) {
    const next = canonicalUrl(request.url);
    if (next) return Response.redirect(next.toString(), 301);
    return env.ASSETS.fetch(request);
  },
};
