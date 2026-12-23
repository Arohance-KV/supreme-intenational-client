import { useMutation } from '@tanstack/react-query';
import { apiFetch } from './api';

export interface ContactInput {
  fullName: string;
  company: string;
  email: string;
  phoneNumber: string;
  message: string;
  website: string; // honeypot
}

// Public contact form. The server stores the lead and emails the team.
export function useSendContact() {
  return useMutation({
    mutationFn: (input: ContactInput) =>
      apiFetch('/contact', {
        method: 'POST',
        body: {
          fullName: input.fullName.trim(),
          email: input.email.trim(),
          subject: input.company.trim() ? `Quote request from ${input.company.trim()}` : 'Quote request',
          message: input.message.trim(),
          phoneNumber: input.phoneNumber.trim() || undefined, // the server rejects a blank value
          website: input.website || undefined,
          iss: 'website-contact',
        },
      }),
  });
}
