export type Contract = {
  county: string;
  tool: string;
  amount: string;
  term: string;
  src: string;
  url: string;
  ver: boolean;
  annual: number | null;
  seats: number | null;
  note: string;
  caveat: string;
  cat: string;
  date: string;
  seatsText: string;
};

export type Tool = {
  slug: string;
  name: string;
  url: string;
  category: string;
  rawCategory: string;
  publicPricing: string;
  cjisNote: string;
  pricingSource: string;
  urlStatus: string;
  cjisStated: boolean;
  lastChecked: string;
  hasPublicPrice: boolean;
  featured: boolean;
  affiliateUrl?: string;
  spotlight?: boolean;
};

export type Category = {
  slug: string;
  name: string;
};

export type CategoryIntro = {
  html: string;
  waitlist: string;
};

export type SiteData = {
  contracts: Contract[];
  tools: Tool[];
  intros: Record<string, CategoryIntro>;
};
