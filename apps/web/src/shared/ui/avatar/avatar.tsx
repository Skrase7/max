import Image from "next/image";
import styles from "./avatar.module.scss";

export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md";
  shape?: "circle" | "rounded";
  variant?: "default" | "workspace" | "profile";
}

const AVATAR_DIMENSIONS = {
  sm: 20,
  md: 40,
} as const;

export function Avatar({
  name,
  src,
  size = "md",
  shape = "circle",
  variant = "default",
}: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase();
  const dimension = AVATAR_DIMENSIONS[size];

  return (
    <span
      className={styles.avatar}
      data-size={size}
      data-shape={shape}
      data-variant={variant}
    >
      {src ? (
        <Image
          className={styles.image}
          src={src}
          alt={name}
          width={dimension}
          height={dimension}
        />
      ) : (
        initial
      )}
    </span>
  );
}
