'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';
import { services } from '@/lib/services';

const schema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  organization: z.string().min(2, 'Organization is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  serviceInterest: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { serviceInterest: '' },
  });

  async function onSubmit(data: FormData) {
    // In production: POST to API route (e.g. FormSpree, Resend)
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-success/30 bg-success/10 p-8 text-center">
        <p className="font-medium text-neutral-dark">Thank you for your inquiry.</p>
        <p className="mt-2 text-neutral-medium text-sm">
          We will get back to you within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-neutral-dark">
          Full Name *
        </label>
        <input
          id="fullName"
          {...register('fullName')}
          className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Your name"
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="organization" className="block text-sm font-medium text-neutral-dark">
          Organization / Hospital Name *
        </label>
        <input
          id="organization"
          {...register('organization')}
          className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Hospital or organization"
        />
        {errors.organization && (
          <p className="mt-1 text-sm text-red-600">{errors.organization.message}</p>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-dark">
            Email *
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-dark">
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="+234 ..."
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor="serviceInterest" className="block text-sm font-medium text-neutral-dark">
          Service Interest *
        </label>
        <select
          id="serviceInterest"
          {...register('serviceInterest')}
          className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        {errors.serviceInterest && (
          <p className="mt-1 text-sm text-red-600">{errors.serviceInterest.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-dark">
          Message / Inquiry *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          className="mt-1 block w-full rounded-lg border border-neutral-light px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="How can we help?"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          'Send Inquiry'
        )}
      </button>
    </form>
  );
}
