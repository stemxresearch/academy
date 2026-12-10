import { BRAND_NAME_LOWER } from "./company";

interface SocialType {
  linkedin: string;
  xTwitter: string;
  githubOwner: string;
  githubRepo: string;
  youtube: string;
  discord: string;
  facebook: string;
  instagram: string;
  reddit: string;
  devto: string;
  hashnode: string;
  medium: string;
  stackoverflow: string;
  crunchbase: string;
  productHunt: string;
  hackerNews: string;
  githubDiscussions: string;
  githubSponsors: string;
  tiktok: string;
  pinterest: string;
  bluesky: string;
  mastodon: string;
}

const _COMPANY_NAME = `${BRAND_NAME_LOWER}Academy`

// Tier 1
const CONST_LINKEDIN = `https://www.linkedin.com/company/${_COMPANY_NAME}`;
const CONST_X_TWITTER = `https://x.com/${_COMPANY_NAME}`;
const CONST_GITHUB_OWNER = `https://github.com/${_COMPANY_NAME}`;
const CONST_GITHUB_REPO = `https://github.com/${_COMPANY_NAME}/${_COMPANY_NAME}`;
const CONST_YOUTUBE = `https://www.youtube.com/@${_COMPANY_NAME}`;
const CONST_DISCORD = `https://discord.gg/${_COMPANY_NAME}`;

// Tier 2
const CONST_FACEBOOK = `https://www.facebook.com/${_COMPANY_NAME}`;
const CONST_INSTAGRAM = `https://www.instagram.com/${_COMPANY_NAME}`;
const CONST_REDDIT = `https://www.reddit.com/r/${_COMPANY_NAME}`;

// Tier 3
const CONST_DEVTO = `https://dev.to/${_COMPANY_NAME}`;
const CONST_HASHNODE = `https://hashnode.com/@${_COMPANY_NAME}`;
const CONST_MEDIUM = `https://medium.com/@${_COMPANY_NAME}`;
const CONST_STACKOVERFLOW = `https://stackoverflow.com/users/${_COMPANY_NAME}`;

// Tier 4
const CONST_CRUNCHBASE = `https://www.crunchbase.com/organization/${_COMPANY_NAME}`;
const CONST_PRODUCT_HUNT = `https://www.producthunt.com/products/${_COMPANY_NAME}`;
const CONST_HACKER_NEWS = `https://news.ycombinator.com/user?id=${_COMPANY_NAME}`;

// Tier 5
const CONST_GITHUB_DISCUSSIONS =
    `https://github.com/${_COMPANY_NAME}/${_COMPANY_NAME}/discussions`;

const CONST_GITHUB_SPONSORS =
    `https://github.com/sponsors/${_COMPANY_NAME}`;

// Protect identity
const CONST_TIKTOK = `https://www.tiktok.com/@${_COMPANY_NAME}`;
const CONST_PINTEREST = `https://www.pinterest.com/${_COMPANY_NAME}`;
const CONST_BLUESKY = `https://bsky.app/profile/${_COMPANY_NAME}.bsky.social`;
const CONST_MASTODON = `https://mastodon.social/@${_COMPANY_NAME}`;

export const CONST_SOCIAL: SocialType = {
  linkedin: CONST_LINKEDIN,
  xTwitter: CONST_X_TWITTER,
  githubOwner: CONST_GITHUB_OWNER,
  githubRepo: CONST_GITHUB_REPO,
  youtube: CONST_YOUTUBE,
  discord: CONST_DISCORD,
  facebook: CONST_FACEBOOK,
  instagram: CONST_INSTAGRAM,
  reddit: CONST_REDDIT,
  devto: CONST_DEVTO,
  hashnode: CONST_HASHNODE,
  medium: CONST_MEDIUM,
  stackoverflow: CONST_STACKOVERFLOW,
  crunchbase: CONST_CRUNCHBASE,
  productHunt: CONST_PRODUCT_HUNT,
  hackerNews: CONST_HACKER_NEWS,
  githubDiscussions: CONST_GITHUB_DISCUSSIONS,
  githubSponsors: CONST_GITHUB_SPONSORS,
  tiktok: CONST_TIKTOK,
  pinterest: CONST_PINTEREST,
  bluesky: CONST_BLUESKY,
  mastodon: CONST_MASTODON,
};