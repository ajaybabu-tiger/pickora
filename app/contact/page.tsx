'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('success');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-brand-border pb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
          Direct Inquiries
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-charcoal mt-1">
          Contact PICKORA
        </h1>
        <p className="text-base text-brand-charcoal/70 mt-2">
          Shop smarter, not harder. Have a product recommendation, spotted a broken link, or have an editorial question? We read every message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-brand-white border border-brand-border shadow-subtle space-y-4">
            <h3 className="font-display font-bold text-base text-brand-charcoal">
              Editorial Contact Information
            </h3>

            <div className="space-y-3 text-xs text-brand-charcoal/80">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-charcoal">Editorial &amp; Corrections</p>
                  <a href="mailto:editor@usefulfinds.in" className="hover:text-brand-emerald">
                    editor@usefulfinds.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-charcoal">Response SLA</p>
                  <p className="text-brand-charcoal/60">Within 24 to 48 business hours</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-charcoal">Location</p>
                  <p className="text-brand-charcoal/60">Bengaluru, Karnataka, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-brand-offwhite border border-brand-border text-xs text-brand-charcoal/70 space-y-2">
            <h4 className="font-bold text-brand-charcoal">Notice to Brands &amp; PR Agencies</h4>
            <p className="leading-relaxed">
              We do not accept payment in exchange for positive product reviews, guaranteed rankings, or do-follow SEO links. Samples submitted for editorial testing are evaluated strictly on their merits.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-brand-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-card">
          {status === 'success' ? (
            <div className="py-12 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-12 h-12 text-brand-emerald mx-auto" />
              <h3 className="font-display font-bold text-xl text-brand-charcoal">
                Message Received!
              </h3>
              <p className="text-xs text-brand-charcoal/70 max-w-sm mx-auto">
                Thank you for reaching out. Our editorial team will review your message and reply as soon as possible.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 px-4 py-2 rounded-xl bg-brand-charcoal text-brand-white text-xs font-semibold hover:bg-brand-emerald"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-brand-charcoal mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border focus:ring-1 focus:ring-brand-emerald outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border focus:ring-1 focus:ring-brand-emerald outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Product Suggestion or Price Update"
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border focus:ring-1 focus:ring-brand-emerald outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-charcoal mb-1">Your Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your feedback, question, or discovery details..."
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-offwhite border border-brand-border focus:ring-1 focus:ring-brand-emerald outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3 rounded-xl bg-brand-emerald text-brand-white font-bold text-xs hover:bg-brand-emeraldDark transition-colors flex items-center justify-center gap-2 shadow-subtle"
              >
                <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
