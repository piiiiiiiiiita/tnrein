"use client";

import { useMemo, useState } from "react";
import { Play } from "lucide-react";

type YouTubeEmbedProps = {
  url: string;
  title: string;
};

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.slice(1);
    }

    if (parsed.hostname.includes("youtube.com")) {
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }

  return null;
}

export function YouTubeEmbed({ url, title }: YouTubeEmbedProps) {
  const [active, setActive] = useState(false);
  const videoId = useMemo(() => getYouTubeId(url), [url]);

  if (!videoId) {
    return (
      <a className="card-link" href={url} rel="noreferrer" target="_blank">
        {title}
      </a>
    );
  }

  if (active) {
    return (
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
      />
    );
  }

  return (
    <button className="card" onClick={() => setActive(true)} type="button">
      <Play size={24} aria-hidden="true" />
      {title}
    </button>
  );
}
