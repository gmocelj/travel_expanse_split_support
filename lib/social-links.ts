/** Trevvy's social profiles: the footer links and Organization.sameAs both read them from here. */
export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/trevvy.app/' },
  // Built from the Page ID of the Facebook Page "Trevvy".
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/1611131488739642' },
] as const

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]['id']

export const SOCIAL_PROFILE_URLS = SOCIAL_LINKS.map((link) => link.url)
