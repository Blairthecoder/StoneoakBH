"use client";

import { useState } from "react";

export default function LiteYouTube({ id, title }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="lite-yt">
      {play ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`} style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}>
          <span aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  );
}
