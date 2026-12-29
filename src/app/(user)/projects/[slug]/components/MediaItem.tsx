import type { ProjectMedia } from '@/common/interfaces';

function youtubeEmbed(value: string) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m)\./, '');
    const id =
      host === 'youtu.be'
        ? url.pathname.slice(1)
        : host === 'youtube.com'
          ? (url.searchParams.get('v') ?? url.pathname.split('/').pop())
          : null;
    return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
  } catch {
    return null;
  }
}

export default function MediaItem({ media, title }: { media: ProjectMedia; title: string }) {
  if (media.mediaType === 'IMAGE') {
    return (
      // Ảnh chụp màn hình có nhiều tỉ lệ khác nhau nên để kích thước tự nhiên, không cắt
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.mediaUrl}
        alt={`Ảnh trong dự án ${title}`}
        loading="lazy"
        className="w-full rounded-lg border"
      />
    );
  }

  const embed = youtubeEmbed(media.mediaUrl);
  return embed ? (
    <iframe
      src={embed}
      title={`Video dự án ${title}`}
      loading="lazy"
      allow="encrypted-media; picture-in-picture; fullscreen"
      className="aspect-video w-full rounded-lg border"
    />
  ) : (
    <video src={media.mediaUrl} controls preload="metadata" className="w-full rounded-lg border" />
  );
}
