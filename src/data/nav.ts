import { site } from './site';

export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  /** Optional first dropdown link to the hub page, e.g. "All loan programs". */
  overviewLabel?: string;
};

export const loanProgramLinks: NavChild[] = [
  { label: 'Conventional Loans', href: '/loan-programs/conventional/', description: 'Flexible terms for well-qualified buyers' },
  { label: 'FHA Loans', href: '/loan-programs/fha/', description: '3.5% down with forgiving credit guidelines' },
  { label: 'VA Loans', href: '/loan-programs/va-loans/', description: 'Zero down, no monthly mortgage insurance' },
  { label: 'Jumbo Loans', href: '/loan-programs/jumbo/', description: 'Luxury financing above conforming limits' },
  { label: 'Construction Loans', href: '/loan-programs/construction/', description: 'Build custom with a one-time close' },
  { label: 'Investor & DSCR', href: '/loan-programs/investor-dscr/', description: 'Qualify on rent, not your W-2' },
  { label: 'Self-Employed Programs', href: '/loan-programs/self-employed/', description: 'Bank statement, 1099, P&L, no-ratio' },
  { label: 'Refinance', href: '/loan-programs/refinance/', description: 'Rate-and-term, cash-out, no lender fee' },
];

export const moveUpLinks: NavChild[] = [
  { label: 'Buy Now. Sell Later.', href: '/solutions/buy-before-you-sell/', description: 'Buy your next home before selling this one' },
  { label: 'Keep Your Home as a Rental', href: '/solutions/keep-your-home-as-a-rental/', description: 'Move up and keep your current home' },
  { label: 'Down Payment Assistance', href: '/solutions/down-payment-assistance/', description: 'Shrink the cash you need to close' },
];

export const divorceLinks: NavChild[] = [
  { label: 'For Homeowners', href: '/divorce-mortgage-planning/', description: 'Keep the home, buy out a spouse, or buy again' },
  { label: 'For Attorneys & Mediators', href: '/divorce-mortgage-planning/attorneys/', description: 'Mortgage feasibility reviews for your clients' },
  { label: 'Free Divorce & Mortgage Guide', href: '/divorce-mortgage-planning/#guide', description: 'Download the plain-English guide' },
  { label: 'Divorce Articles', href: '/blog/?category=Divorce', description: 'Mortgage questions that come up in divorce' },
];

export const buyLinks: NavChild[] = [
  { label: 'First-Time Homebuyers', href: '/solutions/first-time-homebuyers/', description: 'From preapproval to keys, guided' },
  { label: "First-Time Home Buyer's Playbook", href: '/first-time-home-buyer-playbook/', description: 'The free step-by-step playbook' },
  { label: 'VA Loans', href: '/loan-programs/va-loans/', description: 'Zero down, no monthly mortgage insurance' },
];

export const communityLinks: NavChild[] = [
  { label: 'Community Guides', href: '/communities/', description: 'All counties and cities' },
  { label: 'Travis County', href: '/communities/travis-county-tx/', description: 'Austin' },
  { label: 'Williamson County', href: '/communities/williamson-county-tx/', description: 'Cedar Park, Georgetown, Austin' },
  { label: 'San Diego County', href: '/communities/san-diego-county-ca/', description: 'San Diego, San Marcos, Carlsbad' },
];

export const aboutLinks: NavChild[] = [
  { label: 'About Jason', href: '/about/', description: '20+ years helping buyers and homeowners' },
  { label: 'Reviews', href: '/reviews/', description: 'What clients say on Google' },
  { label: 'Partners', href: '/partners/', description: 'For realtors, advisors, attorneys, builders' },
  { label: 'FAQ', href: '/faq/', description: 'Every question I get asked, answered' },
  { label: 'Mortgage Calculator', href: '/resources/calculator/', description: 'Run your real monthly numbers' },
  { label: 'Contact', href: '/contact/', description: 'Call, text or send a message' },
  { label: 'Apply Online', href: site.applyUrl, description: 'Start your secure application' },
];

/**
 * Desktop and mobile menu. Blog always stays a top-level link.
 * If the desktop header ever overflows at 1024px, simplify in this order:
 * shorten labels, merge Buy into "Buy & Move Up", hide the phone below xl,
 * then move Apply into About and the footer.
 */
export const mainNav: NavItem[] = [
  { label: 'Move Up', href: '/solutions/', children: moveUpLinks, overviewLabel: 'All solutions' },
  { label: 'Divorce', href: '/divorce-mortgage-planning/', children: divorceLinks },
  { label: 'Buy', href: '/solutions/first-time-homebuyers/', children: buyLinks },
  { label: 'Loans', href: '/loan-programs/', children: loanProgramLinks, overviewLabel: 'All loan programs' },
  { label: 'Communities', href: '/communities/', children: communityLinks },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/', children: aboutLinks },
];

/** Kept for pages and the footer that still link the original hubs. */
export const solutionLinks: NavChild[] = [
  { label: 'Divorce Mortgage Planning', href: '/divorce-mortgage-planning/', description: 'Keep the home, buy out a spouse, or buy again' },
  ...moveUpLinks,
  { label: 'First-Time Homebuyers', href: '/solutions/first-time-homebuyers/', description: 'From preapproval to keys, guided' },
];

export const resourceLinks: NavChild[] = [
  { label: 'Divorce & Mortgage Guide', href: '/divorce-mortgage-planning/', description: 'Explore your options and download the free guide' },
  { label: 'Free Guides', href: '/resources/', description: 'Downloadable homebuying playbooks' },
  { label: 'Mortgage Calculator', href: '/resources/calculator/', description: 'Run your real monthly numbers' },
  { label: 'Blog', href: '/blog/', description: 'Plain-English mortgage education' },
  { label: 'FAQ', href: '/faq/', description: 'Every question I get asked, answered' },
  { label: 'Partners', href: '/partners/', description: 'For realtors, advisors, attorneys, builders' },
];

export const footerLegalLinks: NavChild[] = [
  { label: 'Privacy Policy', href: 'https://www.planethomelending.com/privacy-policy' },
  { label: 'Terms of Use', href: 'https://www.planethomelending.com/terms-of-use' },
  { label: 'Licensing & Disclosures', href: 'https://www.planethomelending.com/licensing' },
];

export const footerCompanyLinks: NavChild[] = [
  { label: 'About Jason', href: '/about/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Partners', href: '/partners/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Apply Now', href: site.applyUrl },
  { label: 'Schedule a Call', href: '/schedule/' },
];
