export interface RouteMeta {
  title: string;
  description: string;
  noindex?: boolean;
  geo?: { placename: string; position: string; region: string; icbm: string };
}
export declare const routeMeta: Record<string, RouteMeta>;
export declare const notFoundMeta: RouteMeta;
