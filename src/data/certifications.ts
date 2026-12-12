export interface CertificationItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  /** Optional path to a certificate image in /public/certificates/... */
  imageUrl?: string;
  /** Optional path to a certificate PDF in /public/certificates/... */
  pdfUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'python-django-101',
    title: 'Python Django 101',
    date: 'November 2025',
    summary:
      'Foundational Django web development covering MVC/MTV architecture, ORM models, routing, templates, and backend workflows.',
    // Add imageUrl or pdfUrl here once the certificate file is placed in /public/certificates/
  },
];
