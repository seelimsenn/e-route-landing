'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { contactFormSchema, ContactFormData } from '@/lib/schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { TurnstileWidget } from '@/components/ui/TurnstileWidget';
import type { SiteContent } from '@/lib/content';

export const ContactSection: React.FC<{ content: SiteContent['contact'] }> = ({ content }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>('');

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      vehicleModel: '',
      city: '',
      deviceModel: '',
      message: '',
      interestType: 'beta_access',
      kvkkConsent: false,
      turnstileToken: '',
    },
  });

  const handleTurnstileSuccess = (token: string) => {
    setTurnstileToken(token);
    setValue('turnstileToken', token, { shouldValidate: true });
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    setSubmitSuccess(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Form iletilirken bir hata oluştu');
      }

      setSubmitSuccess(json.message || 'Talebiniz başarıyla alındı.');
      reset();
      setTurnstileToken('');
    } catch (err: any) {
      setServerError(
        err.message || 'Bağlantı hatası oluştu, lütfen tekrar deneyin.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="iletisim"
      className="contact-section py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0D2233] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl border border-white/10">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-dc/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <Badge variant="brand" size="md">
                {content.badge}
              </Badge>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {content.title}
              </h2>

              <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                {content.description}
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center text-brand shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">
                      {content.accessTitle}
                    </h4>
                    <p className="text-xs text-ink-muted">
                      {content.accessText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center text-brand shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">
                      {content.feedbackTitle}
                    </h4>
                    <p className="text-xs text-ink-muted">
                      {content.feedbackText}{' '}
                      <span className="text-brand font-medium">
                        {content.email}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center text-brand shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{content.privacyTitle}</h4>
                    <p className="text-xs text-ink-muted">
                      {content.privacyText}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-ink shadow-lifted border border-white/20">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    role="status"
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-soft text-brand-dark flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-8 h-8 text-brand" />
                    </div>
                    <h3 className="text-2xl font-bold text-ink">
                      Teşekkürler!
                    </h3>
                    <p className="text-ink-soft text-sm max-w-md mx-auto">
                      {submitSuccess}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSubmitSuccess(null)}
                      className="mt-4"
                    >
                      Yeni Bir Başvuru Yap
                    </Button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4 text-left"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Ad Soyad *"
                        placeholder="Örn: Selim Şen"
                        {...register('fullName')}
                        error={errors.fullName?.message}
                      />
                      <Input
                        label="E-Posta Adresi *"
                        type="email"
                        placeholder="ornek@domain.com"
                        {...register('email')}
                        error={errors.email?.message}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Araç Modeliniz (Opsiyonel)"
                        placeholder="Örn: Togg T10X, Tesla Model Y"
                        {...register('vehicleModel')}
                        error={errors.vehicleModel?.message}
                      />
                      <Input
                        label="Bulunduğunuz Şehir"
                        placeholder="Örn: İstanbul, Ankara, İzmir"
                        {...register('city')}
                        error={errors.city?.message}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="interest-type"
                        className="block text-xs font-semibold text-ink-soft mb-1.5"
                      >
                        Konu / Talep Türü
                      </label>
                      <select
                        id="interest-type"
                        {...register('interestType')}
                        className="w-full bg-white text-ink text-sm rounded-md border border-black/10 hover:border-black/20 p-2.5 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                      >
                        <option value="beta_access">
                          Uygulamaya erişim hakkında bilgi
                        </option>
                        <option value="android_test">
                          Android kapalı teste katılmak
                        </option>
                        <option value="partnership">
                          Şarj ağı operatörü / İş ortaklığı
                        </option>
                        <option value="support">
                          Geri bildirim / Hata bildirimi
                        </option>
                        <option value="general">Genel bilgi / Destek</option>
                      </select>
                      {errors.interestType?.message && (
                        <p className="mt-1 text-xs text-red-600 font-medium">
                          {errors.interestType.message}
                        </p>
                      )}
                    </div>

                    <Textarea
                      label="Mesajınız / Eklemek İstedikleriniz *"
                      placeholder="Uygulamadan beklentileriniz veya iletmek istediğiniz detaylar..."
                      rows={3}
                      {...register('message')}
                      error={errors.message?.message}
                    />

                    {/* KVKK Consent */}
                    <div className="pt-2">
                      <label className="flex items-start gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          {...register('kvkkConsent')}
                          className="mt-1 w-4 h-4 rounded text-brand focus:ring-brand border-black/20"
                        />
                        <span className="text-xs text-ink-soft leading-tight">
                          Kişisel verilerimin{' '}
                          <Link
                            href="/kvkk"
                            target="_blank"
                            className="text-brand font-semibold hover:underline"
                          >
                            KVKK Aydınlatma Metni
                          </Link>{' '}
                          ve{' '}
                          <Link
                            href="/gizlilik-sozlesmesi"
                            target="_blank"
                            className="text-brand font-semibold hover:underline"
                          >
                            Gizlilik Sözleşmesi
                          </Link>{' '}
                          kapsamında işlenmesini ve benimle iletişime
                          geçilmesini onaylıyorum.
                        </span>
                      </label>
                      {errors.kvkkConsent?.message && (
                        <p className="mt-1 text-xs text-red-600 font-medium">
                          {errors.kvkkConsent.message}
                        </p>
                      )}
                    </div>

                    {/* Cloudflare Turnstile */}
                    <div className="pt-1">
                      <TurnstileWidget
                        onSuccess={handleTurnstileSuccess}
                        onExpire={() => handleTurnstileSuccess('')}
                        onError={() => handleTurnstileSuccess('')}
                      />
                      {errors.turnstileToken?.message && (
                        <p className="text-center text-xs text-red-600 font-medium">
                          {errors.turnstileToken.message}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={isSubmitting}
                      leftIcon={<Send className="w-4 h-4" />}
                      className="w-full font-semibold shadow-floating"
                    >
                      {isSubmitting ? 'İletiliyor...' : 'Talebi Gönder'}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
