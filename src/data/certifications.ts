/**
 * Certifications with credential IDs.
 */

export interface CertificationEntry {
  name: string;
  date: string;
  issuer: string;
  credentialId: string;
  category: 'Meta' | 'Other';
}

export const certifications: CertificationEntry[] = [
  { name: 'HTML and CSS in Depth', date: 'Nov 2025', issuer: 'Meta', credentialId: 'YVRS1NIDGLVC', category: 'Meta' },
  { name: 'Programming with JavaScript', date: 'Oct 2025', issuer: 'Meta', credentialId: '6SM48WYI9MSQ', category: 'Meta' },
  { name: 'Version Control', date: 'Oct 2025', issuer: 'Meta', credentialId: 'EIO1VD10S7NM', category: 'Meta' },
  { name: 'Introduction to Front-End Development', date: 'Sep 2025', issuer: 'Meta', credentialId: 'RZIQALBD57JL', category: 'Meta' },
  { name: 'Introduction to Business Analytics - Tableau', date: 'Jul 2025', issuer: 'Tableau', credentialId: '28MJ6XCM2EE1', category: 'Other' },
  { name: 'Getting Started with Microsoft Excel', date: 'Aug 2025', issuer: 'Coursera', credentialId: 'VXOSO3D1JAVN', category: 'Other' },
];
