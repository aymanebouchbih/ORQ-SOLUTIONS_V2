import { mock } from 'node:test';
import { expect, test } from '@playwright/test';
import { getContactDelivery } from '../lib/contact-delivery';

const enquiry = {
  name: 'Camille Exemple',
  email: 'camille@example.com',
  organisation: '',
  category: '' as const,
  message: 'Un exemple de demande de recette.',
  website: '',
  submission: '8de377ef-a488-4254-881e-a3ce4e93b3ed',
};

test('HTTPS delivery routes messages to Office and requires an acknowledgement', async () => {
  const stub = mock.method(globalThis, 'fetch', async () => Response.json({ id: 'review-message' }));
  const previousKey = process.env.RESEND_API_KEY;
  const previousFrom = process.env.RESEND_FROM;
  try {
    process.env.RESEND_API_KEY = 'review-only';
    process.env.RESEND_FROM = 'notifications@send.orqsolutions.com';
    const deliver = getContactDelivery();
    if (!deliver) throw new Error('HTTPS delivery was not configured');
    await deliver(enquiry);

    const [url, options] = stub.mock.calls[0].arguments;
    expect(url).toBe('https://api.resend.com/emails');
    expect(JSON.parse(String(options?.body))).toMatchObject({
      to: ['office@orqsolutions.com'],
      reply_to: enquiry.email,
    });
    expect(new Headers(options?.headers).get('Idempotency-Key')).toBe('orq-contact/' + enquiry.submission);

    stub.mock.mockImplementation(async () => Response.json({ error: 'Rejected' }, { status: 403 }));
    await expect(deliver(enquiry)).rejects.toThrow('rejected');
    stub.mock.mockImplementation(async () => Response.json({}));
    await expect(deliver(enquiry)).rejects.toThrow('did not acknowledge');
  } finally {
    stub.mock.restore();
    if (previousKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousKey;
    if (previousFrom === undefined) delete process.env.RESEND_FROM;
    else process.env.RESEND_FROM = previousFrom;
  }
});
