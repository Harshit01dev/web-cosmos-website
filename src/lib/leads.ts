export type LeadSource = 'webcosmos.co.in' | 'blog';

export interface LeadSubmissionInput {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  budget?: string;
  service: string;
  message?: string;
  sourceParam?: string | null;
  requireEmail?: boolean;
  requireMessage?: boolean;
  honeypot?: string;
}

export interface LeadSubmissionResult {
  id: string | null;
  spamFiltered?: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function resolveLeadSource(sourceParam?: string | null): LeadSource {
  if (sourceParam === 'blog') return 'blog';
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/blog')) {
    return 'blog';
  }
  return 'webcosmos.co.in';
}

export function validateLeadInput(input: LeadSubmissionInput): string | null {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = (input.email ?? '').trim();
  const service = input.service.trim();
  const message = (input.message ?? '').trim();

  if (name.length < 2 || name.length > 150) {
    return 'Please enter your full name (at least 2 characters).';
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7 || phone.length > 40) {
    return 'Please enter a valid phone or WhatsApp number (at least 7 digits).';
  }

  if (input.requireEmail) {
    if (!email || !EMAIL_PATTERN.test(email) || email.length > 160) {
      return 'Please enter a valid work or contact email address.';
    }
  } else if (email && (!EMAIL_PATTERN.test(email) || email.length > 160)) {
    return 'Please enter a valid email address.';
  }

  if (!service || service.length > 200) {
    return 'Please select at least one service you need.';
  }

  if (input.requireMessage && message.length < 5) {
    return 'Please share a few details about your project goals and timeline.';
  }
  if (message.length > 3000) {
    return 'Please keep your project message under 3,000 characters.';
  }

  return null;
}

export async function submitLead(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResult> {
  if ((input.honeypot ?? '').trim().length > 0) {
    return { id: null, spamFiltered: true };
  }

  const validationError = validateLeadInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const [{ getFirestoreDb }, { addDoc, collection, serverTimestamp }] =
    await Promise.all([
      import('./firebase'),
      import('firebase/firestore/lite'),
    ]);

  const db = await getFirestoreDb();
  if (!db) {
    throw new Error(
      'Inquiry service is not configured yet. Please email contact@webcosmos.co.in directly.'
    );
  }

  const payload = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: (input.email ?? '').trim(),
    company: (input.company ?? '').trim(),
    budget: (input.budget ?? '').trim(),
    service: input.service.trim(),
    message: (input.message ?? '').trim(),
    source: resolveLeadSource(input.sourceParam),
    status: 'open' as const,
    assignedTo: null,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'leads'), payload);
  return { id: docRef.id };
}
