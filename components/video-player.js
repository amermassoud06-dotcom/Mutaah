export default function VideoPlayer({ videoId, title, description, linkLabel="شاهد على YouTube" }) {
  return (
    <figure className="video-player">
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <figcaption><strong>{title}</strong>{description ? <p>{description}</p> : null}
        <a className="card-action" href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`} target="_blank" rel="noopener noreferrer">{linkLabel} ↗</a>
      </figcaption>
    </figure>
  );
}
