import React from "react";
import {
  HeartHandshake,
  Sparkles,
  Megaphone,
  Wrench,
  Store,
  Camera,
  Users,
} from "lucide-react";

export function DepartmentIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Megaphone":
      return <Megaphone className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Store":
      return <Store className={className} />;
    case "Camera":
      return <Camera className={className} />;
    default:
      return <Users className={className} />;
  }
}
