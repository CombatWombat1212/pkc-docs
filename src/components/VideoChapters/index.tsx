import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

/**
 * Vimeo video with a clickable chapter list underneath.
 *
 * Usage in an .mdx page:
 *
 *   import video from '@site/src/data/video-chapters/section-guide.json';
 *   <VideoChapters video={video} />
 *
 * The JSON file holds the Vimeo id/hash and the chapters, so they can be edited
 * without touching the page. A page can hold several videos. <Seek t="2:15">text</Seek>
 * makes a link that jumps the nearest video above it to that time.
 *
 * Deep link: add ?t=2:15 (or ?t=135) to the page URL to start the page's first video there.
 */

export type Chapter = {
  /** Start time: seconds (135) or "m:ss" / "h:mm:ss" ("2:15"). */
  time: number | string;
  title: string;
};

export type VideoData = {
  provider: 'vimeo';
  /** Vimeo video id, e.g. "123456789". Empty until the video is uploaded. */
  id: string;
  /** The private hash for unlisted videos (the part after the id in vimeo.com/123456789/abcdef1234). */
  hash?: string;
  title: string;
  /**
   * TEMPORARY, REMOVE BEFORE LAUNCH: local file shown while `id` is empty, for reviewing
   * chapters before the video is on Vimeo, e.g. "/videos/section-guide.mp4" (static/videos is git-ignored).
   */
  previewSrc?: string;
  chapters: Chapter[];
};

const SEEK_EVENT = 'pkc-video-seek';

/** The local preview file is only used by the dev server (npm start), never in a build. */
const SHOW_LOCAL_PREVIEW = process.env.NODE_ENV !== 'production';

/** "1:02:03" | "2:15" | "135" | 135 -> seconds */
export function toSeconds(time: number | string): number {
  if (typeof time === 'number') return time;
  const parts = time.trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  return parts.reduce((total, n) => total * 60 + n, 0);
}

/** 135 -> "2:15", 3723 -> "1:02:03" */
export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

// ---- Vimeo Player SDK, loaded once, in the browser only ----------------------

type VimeoPlayer = {
  setCurrentTime(seconds: number): Promise<number>;
  play(): Promise<void>;
  on(event: string, cb: (data: {seconds: number}) => void): void;
  destroy(): Promise<void>;
};
declare global {
  interface Window {
    Vimeo?: {Player: new (el: HTMLIFrameElement) => VimeoPlayer};
  }
}

let sdkPromise: Promise<void> | null = null;
function loadVimeoSdk(): Promise<void> {
  if (window.Vimeo?.Player) return Promise.resolve();
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://player.vimeo.com/api/player.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        sdkPromise = null;
        reject(new Error('Could not load the Vimeo player'));
      };
      document.head.appendChild(script);
    });
  }
  return sdkPromise;
}

const WRAPPER_ATTR = 'data-video-chapters';

function readStartTime(): number {
  if (typeof window === 'undefined') return 0;
  const t = new URLSearchParams(window.location.search).get('t');
  return t ? toSeconds(t) : 0;
}

// ---- Components --------------------------------------------------------------

export default function VideoChapters({video}: {video: VideoData}): React.ReactElement {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<VimeoPlayer | null>(null);
  const fileRef = useRef<HTMLVideoElement>(null); // TEMPORARY local preview
  const frameRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  // Start time from ?t= is only known in the browser; render 0 on the server.
  const [startAt, setStartAt] = useState(0);
  const localPreview = SHOW_LOCAL_PREVIEW && !video.id ? video.previewSrc : undefined; // TEMPORARY
  const vimeoId = localPreview ? '' : video.id;

  const chapters = useMemo(
    () =>
      video.chapters
        .map((c) => ({...c, seconds: toSeconds(c.time)}))
        .sort((a, b) => a.seconds - b.seconds),
    [video.chapters],
  );

  const activeIndex = useMemo(() => {
    let index = -1;
    chapters.forEach((c, i) => {
      if (current >= c.seconds) index = i;
    });
    return index;
  }, [chapters, current]);

  useEffect(() => {
    const t = readStartTime();
    // ?t= only applies to the first video on the page.
    const isFirst = document.querySelector(`[${WRAPPER_ATTR}]`) === wrapperRef.current;
    if (t > 0 && isFirst) {
      setStartAt(t);
      setCurrent(t);
    }
  }, []);

  // Hook the iframe up to the Vimeo SDK once it is on the page.
  useEffect(() => {
    if (!vimeoId || !iframeRef.current) return undefined;
    let cancelled = false;
    loadVimeoSdk()
      .then(() => {
        if (cancelled || !iframeRef.current || !window.Vimeo) return;
        const player = new window.Vimeo.Player(iframeRef.current);
        player.on('timeupdate', ({seconds}) => setCurrent(seconds));
        player.on('seeked', ({seconds}) => setCurrent(seconds));
        playerRef.current = player;
      })
      .catch(() => {
        /* Video still plays; chapter clicks just won't seek. */
      });
    return () => {
      cancelled = true;
      playerRef.current?.destroy().catch(() => {});
      playerRef.current = null;
    };
    // startAt changes the iframe src, which reloads the player.
  }, [vimeoId, video.hash, startAt]);

  const seek = useCallback((seconds: number) => {
    setCurrent(seconds);
    const file = fileRef.current; // TEMPORARY local preview
    if (file) {
      file.currentTime = seconds;
      file.play().catch(() => {});
    }
    const player = playerRef.current;
    if (player) {
      player
        .setCurrentTime(seconds)
        // Some phones block play() from outside the player; the time is still set,
        // so the viewer just taps play.
        .then(() => player.play().catch(() => {}))
        .catch(() => {});
    }
    // Bring the video into view if it was scrolled away (e.g. a <Seek> link further down).
    const frame = frameRef.current;
    if (frame) {
      const rect = frame.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) {
        frame.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }
  }, []);

  // <Seek> links below this video (each one goes to the nearest video above it).
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;
    const onSeek = (e: Event) => seek((e as CustomEvent<number>).detail);
    el.addEventListener(SEEK_EVENT, onSeek);
    return () => el.removeEventListener(SEEK_EVENT, onSeek);
  }, [seek]);

  const params = new URLSearchParams({badge: '0', byline: '0', portrait: '0', title: '0', dnt: '1'});
  if (video.hash) params.set('h', video.hash);
  const src = `https://player.vimeo.com/video/${vimeoId}?${params}${startAt > 0 ? `#t=${Math.floor(startAt)}s` : ''}`;

  return (
    <div className={styles.wrapper} ref={wrapperRef} {...{[WRAPPER_ATTR]: ''}}>
      <div className={styles.frame} ref={frameRef}>
        {vimeoId ? (
          <iframe
            key={src}
            ref={iframeRef}
            src={src}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : localPreview ? (
          // TEMPORARY local preview, remove before launch
          <video
            ref={fileRef}
            src={localPreview}
            controls
            preload="metadata"
            aria-label={video.title}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              if (startAt > 0) e.currentTarget.currentTime = startAt;
            }}
          />
        ) : (
          <div className={styles.placeholder}>Video coming soon</div>
        )}
      </div>

      {chapters.length > 0 && (
        <nav className={styles.chapters} aria-label={`Chapters: ${video.title}`}>
          <h3 className={styles.heading}>Chapters</h3>
          <ol className={styles.list}>
            {chapters.map((c, i) => {
              const active = i === activeIndex;
              return (
                <li key={`${c.seconds}-${c.title}`}>
                  <button
                    type="button"
                    className={clsx(styles.chapter, active && styles.active)}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => seek(c.seconds)}>
                    <span className={styles.time}>{formatTime(c.seconds)}</span>
                    <span className={styles.title}>{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </div>
  );
}

/** The last video on the page that comes before `el`, or the first video if none does. */
function videoFor(el: HTMLElement): HTMLElement | null {
  const videos = Array.from(document.querySelectorAll<HTMLElement>(`[${WRAPPER_ATTR}]`));
  const before = videos.filter((v) => v.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
  return before[before.length - 1] ?? videos[0] ?? null;
}

/** Inline link that jumps the nearest video above it to a time: <Seek t="2:15">Open the CMS</Seek> */
export function Seek({t, children}: {t: number | string; children?: React.ReactNode}): React.ReactElement {
  const seconds = toSeconds(t);
  return (
    <button
      type="button"
      className={styles.seek}
      onClick={(e) => videoFor(e.currentTarget)?.dispatchEvent(new CustomEvent(SEEK_EVENT, {detail: seconds}))}>
      {children ?? formatTime(seconds)}
      {children ? <span className={styles.seekTime}> ({formatTime(seconds)})</span> : null}
    </button>
  );
}
