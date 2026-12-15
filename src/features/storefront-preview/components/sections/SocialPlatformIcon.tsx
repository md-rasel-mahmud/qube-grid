"use client";

import React from "react";
import {
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "lucide-react";
import type { SocialPlatform } from "@/features/theme-editor/types/theme";

interface SocialPlatformIconProps {
  platform: SocialPlatform;
}

/**
 * Renders the corresponding Lucide brand icon for a configured social platform.
 */
export function SocialPlatformIcon({ platform }: SocialPlatformIconProps) {
  switch (platform) {
    case "instagram":
      return <InstagramIcon />;
    case "twitter":
      return <TwitterIcon />;
    case "facebook":
      return <FacebookIcon />;
    case "youtube":
      return <YoutubeIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    default:
      return <GlobeIcon />;
  }
}
