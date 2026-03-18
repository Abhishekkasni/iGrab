import yt_dlp
import re
import os
from dotenv import load_dotenv

load_dotenv()

def extract_hashtags(caption: str) -> list[str]:
    return re.findall(r"#(\w+)", caption or "")

def fetch_post_ytdlp(shortcode: str) -> dict:
    urls_to_try = [
        f"https://www.instagram.com/p/{shortcode}/",
        f"https://www.instagram.com/reel/{shortcode}/",
        f"https://www.instagram.com/tv/{shortcode}/",
    ]

    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
    }

    info = None
    for url in urls_to_try:
        try:
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(url, download=False)
            if info:
                break
        except Exception:
            continue

    if not info:
        raise ValueError(f"Could not fetch post: {shortcode}")

    formats = info.get("formats", [])
    video_formats = [
        f for f in formats
        if f.get("vcodec") != "none" and f.get("url")
    ]
    video_formats.sort(key=lambda f: f.get("height", 0), reverse=True)

    download_options = []
    seen = set()
    for f in video_formats:
        h = f.get("height", 0)
        if h in seen:
            continue
        seen.add(h)
        size_bytes = f.get("filesize") or f.get("filesize_approx") or 0
        download_options.append({
            "label": f"{'HD' if h >= 720 else 'SD'} Video",
            "url": f["url"],
            "quality": f"{h}p" if h else "Unknown",
            "type": "video",
            "sizeMb": round(size_bytes / 1_048_576, 1) if size_bytes else None,
        })

    thumbnail = info.get("thumbnail") or ""
    if not video_formats:
        download_options.append({
            "label": "Image",
            "url": thumbnail,
            "quality": "JPG",
            "type": "image",
            "sizeMb": None,
        })

    caption = info.get("description") or ""
    uploader = (info.get("uploader_id") or info.get("uploader") or "").lstrip("@")
    post_type = "reel" if "reel" in (info.get("webpage_url") or "") else "post"

    return {
        "shortcode": shortcode,
        "type": post_type,
        "thumbnail": thumbnail,
        "videoUrl": video_formats[0]["url"] if video_formats else None,
        "caption": caption,
        "hashtags": extract_hashtags(caption),
        "username": uploader,
        "displayName": info.get("uploader") or uploader,
        "avatarUrl": "",
        "likes": info.get("like_count") or 0,
        "comments": info.get("comment_count") or 0,
        "views": info.get("view_count"),
        "postedAt": info.get("upload_date") or "",
        "mediaItems": [
            {"url": f["url"], "type": "video", "thumbnail": thumbnail}
            for f in video_formats[:3]
        ] or [{"url": thumbnail, "type": "image"}],
        "downloadOptions": download_options,
    }