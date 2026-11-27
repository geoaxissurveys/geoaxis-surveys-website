export type SocialPlatformId = "instagram" | "facebook" | "linkedin";

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  url: string;
  ariaLabel: string;
}

/**
 * Centralized official GeoAxis Surveys social media profile configuration.
 */
export const GEOAXIS_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: "instagram",
    name: "Instagram",
    url: "https://www.instagram.com/geoaxis_surveys/",
    ariaLabel: "Follow GeoAxis Surveys on Instagram (opens in a new tab)",
  },
  {
    id: "facebook",
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=100056606253572",
    ariaLabel: "Follow GeoAxis Surveys on Facebook (opens in a new tab)",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/geoaxis-surveys-01b930452/",
    ariaLabel: "Connect with GeoAxis Surveys on LinkedIn (opens in a new tab)",
  },
] as const;
