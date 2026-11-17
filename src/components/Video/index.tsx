import React from 'react';
import styles from './styles.module.css';

type VideoProps = {
  /** A YouTube, Vimeo or Loom link (share or embed URL), or a path/URL to an .mp4/.webm file. */
  src: string;
  /** Used for accessibility (screen readers) and as the iframe title. */
  title: string;
  /** Optional line of text shown under the video. */
  caption?: React.ReactNode;
  /** Optional poster image for .mp4 files. */
  poster?: string;
};

type Resolved = {kind: 'iframe'; url: string} | {kind: 'file'; url: string};

/** Turns any supported share link into an embeddable URL. */
function resolve(src: string): Resolved {
  const url = src.trim();

  // YouTube: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID
  const yt =
    url.match(/youtu\.be\/([\w-]{6,})/) ??
    url.match(/youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)([\w-]{6,})/);
  if (yt) {
    return {kind: 'iframe', url: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`};
  }

  // Vimeo: vimeo.com/ID(/hash), player.vimeo.com/video/ID?h=hash
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) {
    const hash = vimeo[2] ?? new URL(url).searchParams.get('h');
    const h = hash ? `h=${hash}&` : '';
    return {kind: 'iframe', url: `https://player.vimeo.com/video/${vimeo[1]}?${h}badge=0&byline=0&title=0`};
  }

  // Loom: loom.com/share/ID or loom.com/embed/ID
  const loom = url.match(/loom\.com\/(?:share|embed)\/(\w+)/);
  if (loom) {
    return {kind: 'iframe', url: `https://www.loom.com/embed/${loom[1]}?hide_owner=true&hide_share=true`};
  }

  // Anything else is treated as a direct video file (mp4, webm, ...)
  return {kind: 'file', url};
}

export default function Video({src, title, caption, poster}: VideoProps): React.ReactElement {
  const video = resolve(src);
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        {video.kind === 'iframe' ? (
          <iframe
            src={video.url}
            title={title}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <video controls preload="metadata" poster={poster} aria-label={title}>
            <source src={video.url} />
            Your browser can’t play this video. <a href={video.url}>Download it instead</a>.
          </video>
        )}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
