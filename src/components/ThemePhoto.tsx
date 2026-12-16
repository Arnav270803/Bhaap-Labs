import { srcSet, type Photo } from "../data/media.ts";
import { cx } from "../lib/cx.ts";
import { useThemeContext } from "../theme-context.ts";

interface ThemePhotoProps {
  light: Photo;
  dark?: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  lightImgClassName?: string;
  darkImgClassName?: string;
}

export function ThemePhoto({
  light,
  dark,
  sizes,
  priority = false,
  className,
  imgClassName,
  lightImgClassName,
  darkImgClassName,
}: ThemePhotoProps) {
  const { theme } = useThemeContext();

  if (!dark) {
    return (
      <Picture
        photo={light}
        sizes={sizes}
        priority={priority}
        active
        className={className}
        imgClassName={cx(imgClassName, lightImgClassName)}
      />
    );
  }

  return (
    <>
      <Picture
        photo={light}
        sizes={sizes}
        priority={priority}
        active={theme === "light"}
        className={cx("theme-photo theme-photo-light", className)}
        imgClassName={cx(imgClassName, lightImgClassName)}
      />
      <Picture
        photo={dark}
        sizes={sizes}
        priority={priority}
        active={theme === "dark"}
        className={cx("theme-photo theme-photo-dark", className)}
        imgClassName={cx(imgClassName, darkImgClassName)}
      />
    </>
  );
}

function Picture({
  photo,
  sizes,
  priority,
  active,
  className,
  imgClassName,
}: {
  photo: Photo;
  sizes: string;
  priority: boolean;
  active: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const fallback = photo.webp[photo.webp.length - 1];
  if (!fallback) return null;

  return (
    <picture className={className} aria-hidden={active ? undefined : true}>
      <source type="image/avif" srcSet={srcSet(photo.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo.webp)} sizes={sizes} />
      <img
        src={fallback.src}
        alt={active ? photo.alt : ""}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? (active ? "high" : "low") : "auto"}
        className={cx("h-full w-full object-cover", imgClassName)}
      />
    </picture>
  );
}
