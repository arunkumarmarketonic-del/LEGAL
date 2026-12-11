import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { submitPublicEnquiry } from '../services/firestoreChambers';
import type { ServiceCategory } from '../types/legal';

interface EnquiryFormProps {
  categories: ServiceCategory[];
  defaultLegalArea?: string;
  compact?: boolean;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  categories,
  defaultLegalArea = '',
  compact = false,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [subject, setSubject] = useState('');
  const [legalArea, setLegalArea] = useState(defaultLegalArea || (categories[0]?.name ?? 'Civil Law'));
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam protection
  const [bciAcknowledged, setBciAcknowledged] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<{ code: string; message: string } | null>(null);

  const validateClient = (): string | null => {
    if (fullName.trim().length < 2 || fullName.trim().length > 120) {
      return 'Please enter your full name (2–120 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || email.trim().length > 160) {
      return 'Please enter a valid email address.';
    }
    const digits = phone.replace(/[\s\-+()]/g, '');
    if (digits.length < 8 || digits.length > 15 || !/^\d+$/.test(digits)) {
      return 'Please enter a valid telephone number (8–15 digits).';
    }
    if (city.trim().length < 2 || city.trim().length > 100) {
      return 'Please enter your city or jurisdiction.';
    }
    if (subject.trim().length < 3 || subject.trim().length > 180) {
      return 'Please enter a brief subject for your enquiry (3–180 characters).';
    }
    if (!legalArea) return 'Please select a relevant legal area.';
    if (message.trim().length < 15 || message.trim().length > 3000) {
      return 'Please summarize your matter briefly (15–3000 characters).';
    }
    if (!bciAcknowledged) {
      return 'Please confirm the Bar Council of India Rule 36 disclosure checkbox.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (website.trim().length > 0) {
      setErrorMsg('Automated submission rejected.');
      return;
    }

    const validationError = validateClient();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitPublicEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        subject: subject.trim(),
        legalArea,
        message: message.trim(),
        bciAcknowledged,
      });
      setSuccessRef({ code: result.referenceCode, message: result.message });
      setFullName('');
      setEmail('');
      setPhone('');
      setCity('');
      setSubject('');
      setMessage('');
      setBciAcknowledged(false);
    } catch {
      setErrorMsg('Unable to submit enquiry right now. Please verify your inputs and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div className="bg-white border border-slate-200 p-8">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif-editorial text-xl font-semibold text-[#101F35]">
              Enquiry Recorded Confidentially
            </h3>
            <p className="text-xs font-mono-tabular text-[#B99A5B] mt-1">
              Reference ID: {successRef.code}
            </p>
          </div>
        </div>
        <p className="text-sm text-[#343B45] leading-relaxed mb-6">{successRef.message}</p>
        <button
          type="button"
          onClick={() => setSuccessRef(null)}
          className="px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white hover:bg-[#202A35] transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-slate-200 ${compact ? 'p-6' : 'p-6 sm:p-8'}`}
    >
      <div className="mb-6">
        <h3 className="font-serif-editorial text-2xl font-semibold text-[#101F35]">
          Chamber Consultation Enquiry
        </h3>
        <p className="text-xs text-[#64748B] mt-1.5">
          Submissions are confidential and reviewed strictly for conflict checks and appointment
          scheduling.
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-medium text-[#101F35] mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          />
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#101F35] mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-medium text-[#101F35] mb-1.5">
            Phone Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          />
        </div>

        <div>
          <label htmlFor="enq-city" className="block text-xs font-medium text-[#101F35] mb-1.5">
            City / Jurisdiction *
          </label>
          <input
            id="enq-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., New Delhi"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          />
        </div>

        <div>
          <label htmlFor="enq-area" className="block text-xs font-medium text-[#101F35] mb-1.5">
            Relevant Legal Area *
          </label>
          <select
            id="enq-area"
            value={legalArea}
            onChange={(e) => setLegalArea(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="General Legal Advisory">General Legal Advisory</option>
          </select>
        </div>

        <div>
          <label htmlFor="enq-subject" className="block text-xs font-medium text-[#101F35] mb-1.5">
            Subject *
          </label>
          <input
            id="enq-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief matter subject"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
          />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="enq-message" className="block text-xs font-medium text-[#101F35] mb-1.5">
          Matter Summary *
        </label>
        <textarea
          id="enq-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please outline key dates, forum/court (if any), and the nature of assistance requested. Avoid attaching sensitive confidential documents here."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 bg-white text-[#101F35] focus:outline-none focus:border-[#101F35]"
        />
      </div>

      <label className="flex items-start gap-2.5 mb-6 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={bciAcknowledged}
          onChange={(e) => setBciAcknowledged(e.target.checked)}
          className="mt-1 w-4 h-4 accent-[#101F35]"
        />
        <span className="text-xs leading-relaxed text-[#64748B]">
          I confirm that I am requesting information voluntarily, and I understand that submitting
          this enquiry does not create an advocate-client relationship or constitute solicitation
          under Bar Council of India Rule 36.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#101F35] text-white hover:bg-[#202A35] disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4 text-[#B99A5B]" />
        <span>{submitting ? 'Submitting Enquiry...' : 'Submit Confidential Enquiry'}</span>
      </button>
    </form>
  );
};
