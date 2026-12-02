// Typings for the built bundle (dist/portscape-embed.js), copied next to it
// by `npm run export`. Keep in sync with src/index.ts.

export type Quality = 'high' | 'medium' | 'low';

export interface PortDemoOptions {
  /** URL of a port folder: layout.json, manifest.json, the terminal files and replays. */
  baseUrl: string;
  /** Replay file inside the folder. Default: the manifest's first replay. */
  replay?: string;
  /** Rendering quality. Default 'high' (adaptive resolution lowers it on slow GPUs). */
  quality?: Quality;
  /** Where the replay starts, in seconds from its beginning. Default 0. */
  startAt?: number;
  /** Replay speed (stream seconds per real second). Default 30. */
  speed?: number;
  /** Start playing once loaded. Default true. */
  autoplay?: boolean;
  /** Initial camera preset (by name). Default: the manifest's first preset. */
  preset?: string;
  /** Only show these presets (by name), in this order. Default: all. */
  presets?: string[];
  /** Stop rendering while the container is out of view. Default true. */
  pauseOffscreen?: boolean;
}

export interface PortDemo {
  /** The underlying @portscape/scene PortView. */
  readonly view: unknown;
  dispose(): void;
}

/** Mounts the demo into `container` (which needs a size). */
export function mountPortDemo(container: HTMLElement, opts: PortDemoOptions): Promise<PortDemo>;
