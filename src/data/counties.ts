/**
 * County hubs for /communities/<slug>/. City guides live in the `communities`
 * content collection and list the counties they belong to; each hub shows every
 * city whose `counties` includes its slug. Facts come from official county sites,
 * each listed in `sources` with the date it was checked.
 */

export type CountyLink = { name: string; url: string };

export type County = {
  slug: string;
  name: string;
  state: 'TX' | 'CA';
  summary: string;
  intro: string;
  reviewedDate: string;
  schoolDistricts: { name: string; url: string; boundaryUrl?: string }[];
  links: CountyLink[];
  officialCalendars: CountyLink[];
  sources: { label: string; url: string; accessed: string }[];
};

const ACCESSED = '2026-12-04';

export const counties: County[] = [
  {
    slug: 'travis-county-tx',
    name: 'Travis County',
    state: 'TX',
    summary: 'Home to Austin, the county was established in 1839.',
    intro:
      'Travis County was established in 1839 and is governed by a Commissioners Court made up of a County Judge and four commissioners. Its Exposition Center is home to the Star of Texas Fair and Rodeo. The county runs its own parks system alongside the parks operated by the cities within it.',
    reviewedDate: ACCESSED,
    schoolDistricts: [
      {
        name: 'Austin ISD',
        url: 'https://www.austinisd.org/',
      },
    ],
    links: [
      { name: 'Travis County', url: 'https://www.traviscountytx.gov/' },
      { name: 'Travis County Parks', url: 'https://parks.traviscountytx.gov/' },
      {
        name: 'Texas Education Agency: find a school or district',
        url: 'https://tea.texas.gov/families-and-students/enrolling-and-finding-schools',
      },
    ],
    officialCalendars: [{ name: 'City of Austin events', url: 'https://www.austintexas.gov/events' }],
    sources: [
      { label: 'Travis County official website', url: 'https://www.traviscountytx.gov/', accessed: ACCESSED },
      { label: 'Travis County departments', url: 'https://www.traviscountytx.gov/departments', accessed: ACCESSED },
      {
        label: 'Texas Education Agency: Enrolling and Finding Schools',
        url: 'https://tea.texas.gov/families-and-students/enrolling-and-finding-schools',
        accessed: ACCESSED,
      },
    ],
  },
  {
    slug: 'williamson-county-tx',
    name: 'Williamson County',
    state: 'TX',
    summary: 'North of Austin, organized in 1848, with its historic courthouse in Georgetown.',
    intro:
      "Williamson County was organized in 1848. Its historic courthouse stands at 710 S. Main Street in Georgetown. The county operates its own parks, publishes a community events calendar, and is served by several independent school districts whose boundaries don't always follow city limits.",
    reviewedDate: ACCESSED,
    schoolDistricts: [
      {
        name: 'Leander ISD',
        url: 'https://www.leanderisd.org/',
        boundaryUrl: 'https://www.leanderisd.org/attendancezones/',
      },
      {
        name: 'Round Rock ISD',
        url: 'https://www.roundrockisd.org/',
        boundaryUrl: 'https://www.roundrockisd.org/o/rrisd/page/school-boundaries-and-maps',
      },
      {
        name: 'Georgetown ISD',
        url: 'https://www.georgetownisd.org/',
        boundaryUrl: 'https://www.georgetownisd.org/parents/attendance-zones',
      },
    ],
    links: [
      { name: 'Williamson County', url: 'https://www.wilcotx.gov/' },
      { name: 'Williamson County Parks', url: 'https://www.wilcotx.gov/564/Parks' },
      { name: 'Williamson County history', url: 'https://www.wilcotx.gov/916/History' },
    ],
    officialCalendars: [
      { name: 'Williamson County community events', url: 'https://www.wilcotx.gov/calendar.aspx?CID=39' },
    ],
    sources: [
      { label: 'Williamson County: History', url: 'https://www.wilcotx.gov/916/History', accessed: ACCESSED },
      { label: 'Williamson County: Parks', url: 'https://www.wilcotx.gov/564/Parks', accessed: ACCESSED },
      {
        label: 'Leander ISD: Attendance zones',
        url: 'https://www.leanderisd.org/attendancezones/',
        accessed: ACCESSED,
      },
      {
        label: 'Round Rock ISD: School boundaries and maps',
        url: 'https://www.roundrockisd.org/o/rrisd/page/school-boundaries-and-maps',
        accessed: ACCESSED,
      },
      {
        label: 'Georgetown ISD: Attendance zones',
        url: 'https://www.georgetownisd.org/parents/attendance-zones',
        accessed: ACCESSED,
      },
    ],
  },
  {
    slug: 'san-diego-county-ca',
    name: 'San Diego County',
    state: 'CA',
    summary: 'Eighteen cities plus a large unincorporated area along the Southern California coast and inland.',
    intro:
      'The County of San Diego provides health, public safety and community services to the region’s 18 cities and a large unincorporated area. County Parks and Recreation runs regional parks and campgrounds across the county, in addition to the parks each city maintains. School district boundaries vary across the region, so it’s worth confirming the district for a specific address.',
    reviewedDate: ACCESSED,
    schoolDistricts: [],
    links: [
      { name: 'County of San Diego', url: 'https://www.sandiegocounty.gov/' },
      { name: 'County of San Diego Parks and Recreation', url: 'https://www.sdparks.org/' },
    ],
    officialCalendars: [],
    sources: [
      { label: 'County of San Diego official website', url: 'https://www.sandiegocounty.gov/', accessed: ACCESSED },
      { label: 'County of San Diego Parks and Recreation', url: 'https://www.sdparks.org/', accessed: ACCESSED },
    ],
  },
];

/**
 * Areas covered by the community guides, for the site-wide FinancialService
 * `areaServed`. Describes where clients are served, not office locations
 * (the only home base is Cedar Park).
 */
export const serviceAreas = [
  { type: 'AdministrativeArea', name: 'Travis County, TX' },
  { type: 'AdministrativeArea', name: 'Williamson County, TX' },
  { type: 'AdministrativeArea', name: 'San Diego County, CA' },
  { type: 'City', name: 'Austin, TX' },
  { type: 'City', name: 'Cedar Park, TX' },
  { type: 'City', name: 'Georgetown, TX' },
  { type: 'City', name: 'San Diego, CA' },
  { type: 'City', name: 'San Marcos, CA' },
  { type: 'City', name: 'Carlsbad, CA' },
] as const;

export function getCounty(slug: string): County | undefined {
  return counties.find((county) => county.slug === slug);
}
