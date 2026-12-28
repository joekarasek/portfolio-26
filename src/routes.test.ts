import { describe, expect, it } from "vitest";

import { routes } from "./routes";

describe("routes", () => {
  const layout = routes[0];
  const children = layout && "children" in layout ? (layout.children ?? []) : [];
  const paths = children.flatMap((route) => ("path" in route && route.path ? [route.path] : []));

  it("registers the 404 page and catch-all", () => {
    expect(paths).toContain("404");
    expect(paths).toContain("*");
    expect(layout && "errorElement" in layout ? layout.errorElement : undefined).toBeTruthy();
  });

  it("keeps known static paths intact", () => {
    expect(layout?.path).toBe("/");
    expect(children.some((route) => "index" in route && route.index)).toBe(true);
    expect(paths).toContain("about");
    expect(paths).toContain("writing");
    expect(paths).toContain("writing/:slug");
  });
});
