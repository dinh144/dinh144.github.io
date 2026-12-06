/**
 * The "ring" pointer companion: a vermilion dot that trails the native cursor and opens into a ring over links
 * (Cuberto mouse-follower on GSAP, both imported only when this mode is on). The native cursor always stays.
 * Runs only with data-cursor="ring", a fine pointer and motionAllowed(); stops on prefs:change.
 */
import { finePointer, motionAllowed } from './preferences';

type Follower = import('mouse-follower').default;

let cursor: Follower | undefined;
let loading: Promise<typeof import('mouse-follower').default> | undefined;

function wanted(): boolean {
  return document.documentElement.dataset.cursor === 'ring' && finePointer() && motionAllowed();
}

function load() {
  // the library's own CSS is not loaded: Astro drops CSS imported lazily from a client script; themes style .mf-cursor
  loading ??= Promise.all([import('gsap'), import('mouse-follower')]).then(([{ gsap }, { default: MouseFollower }]) => {
    MouseFollower.registerGSAP(gsap);
    return MouseFollower;
  });
  return loading;
}

async function sync() {
  // a page swap drops the follower's element from <body>: rebuild it
  if (cursor && !cursor.el.isConnected) {
    cursor.destroy();
    cursor = undefined;
  }
  if (!wanted()) {
    cursor?.destroy();
    cursor = undefined;
    return;
  }
  if (cursor) return;
  const MouseFollower = await load();
  if (cursor || !wanted()) return;
  cursor = new MouseFollower({
    speed: 0.5,
    skewing: 0,
    stateDetection: { '-pointer': 'a,button,summary,[role="button"]', '-hidden': 'iframe,input,textarea,select' },
  });
}

let started = false;

/** Call once per full page load. */
export function initCursorRing() {
  if (started) return;
  started = true;
  document.addEventListener('prefs:change', () => void sync());
  document.addEventListener('astro:page-load', () => void sync());
  void sync();
}
