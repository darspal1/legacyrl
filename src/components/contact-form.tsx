'use client';
import { useState, type FormEvent } from 'react';
import type { getDictionary } from '@/dictionaries';

type FormDict = Awaited<ReturnType<typeof getDictionary>>['contactPage']['form'];

const inputCls = 'h-[52px] w-full border border-input bg-transparent px-4 text-[15px] outline-none transition-colors duration-500 placeholder:text-muted-foreground/60 focus:border-primary';
const labelCls = 'mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground';

export default function ContactForm({ form }: { form: FormDict }) {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) || '');
    const subject = `Private Contact Request: ${get('interest')}`;
    const body = [
      `${form.fullName}: ${get('fullName')}`,
      `Email: ${get('email')}`,
      `${form.country}: ${get('country')}`,
      `${form.interest}: ${get('interest')}`,
      `${form.callMethod}: ${get('callMethod')}`,
      `${form.callId}: ${get('callId')}`,
      '',
      `${form.message}:`,
      get('message'),
    ].join('\n');
    window.location.href = `mailto:private@rozualafayette.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div><label className={labelCls} htmlFor="fullName">{form.fullName}</label>
          <input id="fullName" name="fullName" required minLength={2} placeholder={form.fullNamePlaceholder} className={inputCls} autoComplete="name" /></div>
        <div><label className={labelCls} htmlFor="email">{form.email}</label>
          <input id="email" name="email" type="email" required placeholder={form.emailPlaceholder} className={inputCls} autoComplete="email" /></div>
      </div>
      <div><label className={labelCls} htmlFor="country">{form.country}</label>
        <input id="country" name="country" required minLength={2} placeholder={form.countryPlaceholder} className={inputCls} autoComplete="country-name" /></div>
      <div className="grid gap-8 md:grid-cols-2">
        <div><label className={labelCls} htmlFor="interest">{form.interest}</label>
          <select id="interest" name="interest" required className={inputCls} defaultValue={form.interests[0]}>
            {form.interests.map((i) => <option key={i} value={i}>{i}</option>)}
          </select></div>
        <div><label className={labelCls} htmlFor="callMethod">{form.callMethod}</label>
          <select id="callMethod" name="callMethod" required className={inputCls} defaultValue={form.callMethods[0]}>
            {form.callMethods.map((m) => <option key={m} value={m}>{m}</option>)}
          </select></div>
      </div>
      <div><label className={labelCls} htmlFor="callId">{form.callId}</label>
        <input id="callId" name="callId" required minLength={2} placeholder={form.callIdPlaceholder} className={inputCls} /></div>
      <div><label className={labelCls} htmlFor="message">{form.message}</label>
        <textarea id="message" name="message" required minLength={10} placeholder={form.messagePlaceholder} className={`${inputCls} h-auto min-h-[140px] py-4`} /></div>
      <div className="pt-2 text-center">
        <button type="submit" className="btn-luxury bg-foreground text-[#FAF7F2] hover:bg-primary-strong">{form.submitButton}</button>
        {sent && <p className="mt-5 text-sm text-muted-foreground" role="status">{form.toastTitle} {form.toastDescription}</p>}
      </div>
    </form>
  );
}
