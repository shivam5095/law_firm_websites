import { contact } from '@/config/contact';
import { SITE_URL } from '@/config/site';

export const firm = {
  name: 'Maurya & Co.',
  shortName: 'Maurya & Co.',
  founder: 'Anand Kumar Maurya',
  founderTitle: 'Advocate & Principal Founder',
  tagline: 'Where Law Meets Strategy.',
  description: 'Maurya & Co., with locations in Noida and Varanasi, provides high-stakes legal counsel, banking recovery litigation, debt restructuring, commercial arbitration, and dispute resolution across premier Indian and cross-border jurisdictions.',
  city: 'Noida',
  state: 'Uttar Pradesh (Delhi NCR)',
  country: 'India',
  website: SITE_URL,
  linkedin: 'https://www.linkedin.com/in/anand-kumar-maurya-1456a11a2/',
  whatsapp: contact.phones[0].replace(/\s/g, ''),
  topBarText: 'Noida • Varanasi | Commercial Arbitration • Banking & Finance • High Courts & Tribunals',
};
