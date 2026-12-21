/**
 * TopVPN service and customer experience profile.
 * Keep operational and reseller claims aligned with the actual service agreement.
 */
export interface Author {
  name: string;
  role: string;
  summary: string;
  bio: string;
  responsibilities: string[];
  methodology: string;
  avatar: string;
  sameAs: string[];
}

export const AUTHOR: Author = {
  name: 'TopVPN Service Team',
  role: 'VPN Service & Customer Support',
  summary: 'The team responsible for TopVPN Premium, customer accounts, service access and support.',
  bio: 'TopVPN focuses on making VPN access straightforward: clear one-time plans, secure checkout, account-based service management and customer support. TopVPN Premium is offered by TopVPN as a reseller. The underlying network and infrastructure are provided by the upstream service partner; TopVPN manages the customer-facing purchase and account experience. We explain what customers are buying, how long each plan lasts, how to access their service details and how to contact us for help. We do not claim to own or operate the underlying VPN network.',
  responsibilities: [
    'Managing the TopVPN Premium customer purchase and account experience',
    'Helping customers access and manage their VPN service details',
    'Providing clear information about plans, one-time payments and manual renewals',
    'Handling customer questions and service-related support',
    'Communicating service limitations and changes accurately',
  ],
  methodology: 'TopVPN describes its own plans, checkout, account features and customer support based on the service currently offered on this website. Network performance, server locations, protocols and availability may depend on the upstream VPN service partner and the customer’s location, device and network. We avoid presenting provider-supplied specifications as independent hands-on test results, and we do not promise that every connection will perform identically.',
  avatar: '/authors/editor.svg',
  sameAs: [],
};
