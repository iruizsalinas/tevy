// Model metadata types and pure helpers shared by pages, endpoints and the viewer.

export const SITE_URL = 'https://tevy.dev';
/** The three.js release the site is built and tested against. */
export const THREE_VERSION = '0.186.1';
export const TRANSCODER_URL = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/examples/jsm/libs/basis/`;
export const CC0_URL = 'https://creativecommons.org/publicdomain/zero/1.0/';

export interface ModelFile {
  lod: number;
  /** Site-absolute path, e.g. /models/<slug>/v1/lod0.glb */
  path: string;
  bytes: number;
  sha256?: string;
  triangles: number;
}

/** One published version of a model. Its files never change once published. */
export interface ModelVersion {
  version: number;
  date: string;
  changes: string;
  preview: string;
  files: ModelFile[];
}

/** The content of /models/<slug>.json (schema 1). */
export interface Model {
  schema: number;
  slug: string;
  name: string;
  category: string;
  tags?: string[];
  description: string;
  /** True for a set that was split into separate models. Its page and files stay online, but the catalog leaves it out. */
  deprecated?: boolean;
  /** The slugs of the models that replace a deprecated set. */
  replacedBy?: string[];
  license: string;
  /** The latest version; `files` are its files. */
  version: number;
  changes: string;
  created?: string;
  updated?: string;
  units?: string;
  up?: string;
  forward?: string;
  dimensions?: { x: number; y: number; z: number };
  /** Moving parts: nodes with their origin at the pivot, such as wheel_FL. */
  parts?: string[];
  /** Animation clips in the file, with their length in seconds. */
  animations?: { name: string; duration: number }[];
  /** True when the meshes carry the _WIND vertex attribute for wind sway. */
  wind?: boolean;
  preview: string;
  files: ModelFile[];
  /** Every version, newest first. */
  versions: ModelVersion[];
}

const CATEGORY_LABELS: Record<string, string> = {
  rocks: 'Rocks',
  trees: 'Trees',
  cars: 'Vehicles',
  vehicles: 'Vehicles',
  plants: 'Plants',
  props: 'Props',
};

/** Free animated guns by the makers of tevy, under a license of their own. */
export const RILAQ_URL = 'https://rilaq.com';

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
}

/** "idle 5 s, walk 1 s": the clips of a model with their rounded length. */
export function formatClips(clips: { name: string; duration: number }[]): string {
  return clips.map((c) => `${c.name} ${Number(c.duration.toFixed(1))} s`).join(', ');
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0)} MB`;
}

export function formatCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return `${Math.round(n / 1000)}k`;
}

export function formatDimensions(d: Model['dimensions']): string {
  if (!d) return '';
  const m = (v: number) => Number(v).toFixed(2).replace(/\.?0+$/, '');
  return `${m(d.x)} × ${m(d.y)} × ${m(d.z)} m`;
}

export function modelUrl(model: Pick<Model, 'slug'>): string {
  return `/models/${model.slug}`;
}

/** Name a downloaded file is saved as, unique across models and versions: <slug>-v<n>-lod<n>.glb */
export function downloadName(slug: string, version: number, file: ModelFile): string {
  return `${slug}-v${version}-lod${file.lod}.glb`;
}

export function lod0(model: Model): ModelFile {
  return model.files.find((f) => f.lod === 0) ?? model.files[0];
}

export function lodLabel(file: ModelFile): string {
  return `LOD${file.lod}`;
}
