import nodemailer from 'nodemailer';
import { email } from '@/config/site';
import type { ContactInput } from './contact';

export function getContactDelivery() {
  const {
    RESEND_API_KEY, RESEND_FROM,
    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM,
  } = process.env;
  const port = Number(SMTP_PORT ?? 465);

  if (RESEND_API_KEY || RESEND_FROM) {
    if (!RESEND_API_KEY || !RESEND_FROM) return;
    const apiKey = RESEND_API_KEY;
    const from = RESEND_FROM;
    return async (data: ContactInput) => {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + apiKey,
          'Content-Type': 'application/json',
          'Idempotency-Key': 'orq-contact/' + data.submission,
        },
        body: JSON.stringify({
          from, to: [email], reply_to: data.email, ...messageContent(data),
        }),
        signal: AbortSignal.timeout(12000),
        redirect: 'error',
      });
      if (!response.ok) {
        await response.body?.cancel();
        throw new Error('Email API rejected the message');
      }
      const result = await response.json();
      if (typeof result?.id !== 'string' || !result.id.trim()) {
        throw new Error('Email API did not acknowledge the message');
      }
    };
  }

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM || ![465, 587].includes(port)) return;
  return async (data: ContactInput) => {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
    });
    const response = await transport.sendMail({
      from: SMTP_FROM, to: email, replyTo: data.email, ...messageContent(data),
    });
    if (!response.accepted.some(address => address.toLowerCase() === email)) {
      throw new Error('SMTP recipient declined');
    }
  };
}

function messageContent(data: ContactInput) {
  return {
    subject: 'ORQ SOLUTIONS — Website enquiry',
    text: [
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Organisation: ' + data.organisation,
      'Category: ' + data.category,
      '',
      data.message,
    ].join('\n'),
  };
}
