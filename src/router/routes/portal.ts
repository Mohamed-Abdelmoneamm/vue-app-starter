import type { Component } from "vue";
import type { RouteLocationNormalized, RouteRecordRaw } from "vue-router";

type Screen = () => Promise<{ default: Component }>;
interface PortalFeature {
  path: string;
  legacyPath?: string;
  icon: string;
  title?: string;
  titleKey?: string;
  actionTitles?: { add: string; edit: string; show: string };
  index: Screen;
  add: Screen;
  show: Screen;
  edit: Screen;
}

const id = ":id([1-9][0-9]{0,14})";
const recordProps = (route: RouteLocationNormalized) => ({ id: Number(route.params.id) });

export function createPortalRoutes(feature: PortalFeature): RouteRecordRaw[] {
  const { path, icon, title, titleKey } = feature;
  const section = "portal-" + path;
  // Keep both forms of the starter's original URLs under the protected layout.
  function aliases(current: string, legacy = current) {
    const links = ["/" + path + legacy];
    if (current !== legacy) links.push(path + legacy);
    if (feature.legacyPath) {
      const old = feature.legacyPath;
      links.push(old + current, "/" + old + legacy);
      if (current !== legacy) links.push(old + legacy);
    }
    return links;
  }
  return [
    {
      path,
      alias: aliases(""),
      name: section,
      component: feature.index,
      meta: { section, icon, title, titleKey },
    },
    {
      path: path + "/new",
      alias: aliases("/new", "/add"),
      name: section + "-add",
      component: feature.add,
      meta: { section, titleKey: feature.actionTitles?.add ?? "crud.add" },
    },
    {
      path: path + "/" + id + "/details",
      alias: aliases("/" + id + "/details", "/show/" + id),
      name: section + "-show",
      component: feature.show,
      props: recordProps,
      meta: { section, titleKey: feature.actionTitles?.show ?? "crud.details" },
    },
    {
      path: path + "/" + id,
      alias: aliases("/" + id, "/edit/" + id),
      name: section + "-edit",
      component: feature.edit,
      props: recordProps,
      meta: { section, titleKey: feature.actionTitles?.edit ?? "crud.edit" },
    },
  ];
}
