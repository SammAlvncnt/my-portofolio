/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { personalInfo } from '../../data/personal';
import { Button } from '../common/Button';
import { Toast } from '../common/Toast';
import { Mail, Github, Linkedin, Twitter, Instagram, Send, Loader2 } from 'lucide-react';
import { useCursorContext } from '../../context/CursorContext';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const getSocialIcon = (platform: string) => {
  const iconProps = { size: 18 };
  switch (platform) {
    case 'github': return <Github {...iconProps} />;
    case 'linkedin': return <Linkedin {...iconProps} />;
    case 'twitter': return <Twitter {...iconProps} />;
    case 'instagram': return <Instagram {...iconProps} />;
    case 'email': return <Mail {...iconProps} />;
    default: return <Mail {...iconProps} />;
  }
};

export const ContactSection: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Focus tracking for floating label animations
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Nama wajib diisi";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email wajib diisi";
      isValid = false;
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(formData.email)) {
        tempErrors.email = "Format email tidak valid";
        isValid = false;
      }
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = "Subjek pesan wajib diisi";
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Isi pesan wajib diisi";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error inline once user starts correcting it
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsHovering(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate real high-fidelity API submit payload delays (EmailJS/Formspree post action)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Successfully resolved
      setToast({
        message: "Pesan berhasil terkirim! Terima kasih telah menghubungi kami.",
        type: "success"
      });
      // Clear form inputs according to Requirement 8.5
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      // Graceful error alert according to Requirement 8.6
      setToast({
        message: "Gagal mengirim pesan karena error jaringan. Silakan coba kembali.",
        type: "error"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-850/60 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            SYS_SECURE_CHANNEL
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white font-display uppercase tracking-tight">
            Hubungi Saya
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Descriptions and Info card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white font-display">
              Let's create something great together.
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-sans mb-4">
              Ada ide kolaborasi menarik atau butuh bantuan untuk merealisasikan desain digital produk Anda? Silakan kirimkan detail pesan Anda di form atau hubungi saya langsung di media sosial berikut.
            </p>

            {/* Email icon detail card */}
            <div className="flex items-center gap-4 p-5 bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl shadow-sm">
              <span className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-[10px] font-mono tracking-wider text-zinc-400">DIRECT_EMAIL</p>
                <a
                  href="mailto:samuelalvincent2005@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  samuelalvincent2005@gmail.com
                </a>
              </div>
            </div>

            {/* Dynamic Social handles footer cloud */}
            <div className="flex flex-col gap-3 pt-6 border-t border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase">Secure Social Channels</span>
              <div className="flex gap-2.5">
                {personalInfo.socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-900 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                    aria-label={`Visit my ${link.platform}`}
                  >
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Controlled Contact Form (Requirements 8 compliance) */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-850 rounded-2xl shadow-sm">
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
              
              {/* Name field with floating label */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-4.5 text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 rounded-xl border transition-all duration-300 focus:outline-none ${
                    errors.name ? 'border-rose-400 dark:border-rose-800' : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 dark:focus:border-indigo-400'
                  }`}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                <label
                  htmlFor="name"
                  className={`absolute left-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wider text-zinc-450 dark:text-zinc-500 pointer-events-none transition-all duration-300 ${
                    focusedField === 'name' || formData.name
                      ? 'scale-80 -translate-y-[85%] left-3 bg-white dark:bg-zinc-950 px-1.5 text-indigo-600 dark:text-indigo-400'
                      : ''
                  }`}
                >
                  Nama Lengkap
                </label>
                {errors.name && (
                  <p id="name-error" className="text-[11px] text-rose-500 dark:text-rose-450 mt-1 font-semibold ml-2">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email field with floating label */}
              <div className="relative">
                <input
                  type="text"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-4.5 text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 rounded-xl border transition-all duration-300 focus:outline-none ${
                    errors.email ? 'border-rose-400 dark:border-rose-800' : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 dark:focus:border-indigo-400'
                  }`}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                <label
                  htmlFor="email"
                  className={`absolute left-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wider text-zinc-450 dark:text-zinc-500 pointer-events-none transition-all duration-300 ${
                    focusedField === 'email' || formData.email
                      ? 'scale-80 -translate-y-[85%] left-3 bg-white dark:bg-zinc-950 px-1.5 text-indigo-600 dark:text-indigo-400'
                      : ''
                  }`}
                >
                  Alamat Email
                </label>
                {errors.email && (
                  <p id="email-error" className="text-[11px] text-rose-500 dark:text-rose-450 mt-1 font-semibold ml-2">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject field with floating label */}
              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-4.5 text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 rounded-xl border transition-all duration-300 focus:outline-none ${
                    errors.subject ? 'border-rose-400 dark:border-rose-800' : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 dark:focus:border-indigo-400'
                  }`}
                  aria-invalid={errors.subject ? "true" : "false"}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                <label
                  htmlFor="subject"
                  className={`absolute left-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wider text-zinc-450 dark:text-zinc-500 pointer-events-none transition-all duration-300 ${
                    focusedField === 'subject' || formData.subject
                      ? 'scale-80 -translate-y-[85%] left-3 bg-white dark:bg-zinc-950 px-1.5 text-indigo-600 dark:text-indigo-400'
                      : ''
                  }`}
                >
                  Subjek Pesan
                </label>
                {errors.subject && (
                  <p id="subject-error" className="text-[11px] text-rose-500 dark:text-rose-450 mt-1 font-semibold ml-2">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message field with floating label */}
              <div className="relative">
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-4 py-4.5 text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 rounded-xl border transition-all duration-300 focus:outline-none resize-none ${
                    errors.message ? 'border-rose-400 dark:border-rose-800' : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500 dark:focus:border-indigo-400'
                  }`}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                <label
                  htmlFor="message"
                  className={`absolute left-4 top-12 -translate-y-1/2 text-xs font-semibold uppercase tracking-wider text-zinc-450 dark:text-zinc-500 pointer-events-none transition-all duration-300 ${
                    focusedField === 'message' || formData.message
                      ? 'scale-80 -translate-y-[150%] left-3 bg-white dark:bg-zinc-950 px-1.5 text-indigo-600 dark:text-indigo-400'
                      : ''
                  }`}
                >
                  Isi Pesan Lengkap
                </label>
                {errors.message && (
                  <p id="message-error" className="text-[11px] text-rose-500 dark:text-rose-450 mt-1 font-semibold ml-2">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit button with spinner throttle */}
              <div className="pt-2">
                <Button
                  disabled={isSubmitting}
                  className="w-full flex justify-center items-center gap-2 font-bold uppercase tracking-wider text-xs scale-hover"
                  type="submit"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      MENGIRIM_PESAN...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      KIRIM PESAN
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Floating alert system alerts */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
};
