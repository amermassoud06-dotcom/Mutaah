export default function VideoPlayer({ videoId, title, description }) {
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
      <figcaption><strong>{title}</strong>{description ? <p>{description}</p> : null}</figcaption>
    </figure>
  );
}
