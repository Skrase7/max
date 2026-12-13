export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md";
  shape?: "circle" | "rounded";
  variant?: "default" | "workspace" | "profile";
}
