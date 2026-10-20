'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { contactFormSchema, ContactFormData } from '@/lib/schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { TurnstileWidget } from '@/components/ui/TurnstileWidget';

const BASVURU_METNI = 'Android kapalı teste katılmak istiyorum.';

// Aynı /api/contact ucunu kullanır (Turnstile + Resend); talep türü android_test olarak gelir.
export function AndroidTestForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      deviceModel: '',
      vehicleModel: '',
      city: '',
      message: BASVURU_METNI,
      interestType: 'android_test',
      kvkkConsent: false,
      turnstileToken: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, interestType: 'android_test' }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'Başvuru iletilemedi.');
      setDone(true);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Bağlantı hatası oluştu, lütfen tekrar deneyin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (done) {
    return (
      <div role="status" className="py-10 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-brand mx-auto" />
        <h3 className="text-xl font-bold text-ink">Başvurun alındı</h3>
        <p className="text-sm text-ink-soft max-w-md mx-auto">
          Seni test listesine ekleyince bu adrese e-posta göndereceğiz. Ardından bu sayfadaki 2. adımdaki bağlantıyı aç.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Ad Soyad *"
          placeholder="Örn: Ayşe Yılmaz"
          {...register('fullName')}
          error={errors.fullName?.message}
        />
        <Input
          label="Google hesabının e-postası *"
          type="email"
          placeholder="ornek@gmail.com"
          {...register('email')}
          error={errors.email?.message}
        />
      </div>
      <p className="text-xs text-ink-muted -mt-2">
        Play Store’da oturum açtığın Google hesabı olmalı (genellikle @gmail.com).
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Telefon modelin (Opsiyonel)"
          placeholder="Örn: Samsung Galaxy S23"
          {...register('deviceModel')}
          error={errors.deviceModel?.message}
        />
        <Input
          label="Araç modelin (Opsiyonel)"
          placeholder="Örn: Togg T10X"
          {...register('vehicleModel')}
          error={errors.vehicleModel?.message}
        />
      </div>
      <Textarea label="Mesajın" rows={2} {...register('message')} error={errors.message?.message} />

      <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
        <input
          type="checkbox"
          {...register('kvkkConsent')}
          className="mt-1 w-4 h-4 rounded text-brand focus:ring-brand border-black/20"
        />
        <span className="text-xs text-ink-soft leading-tight">
          Kişisel verilerimin{' '}
          <Link href="/kvkk" target="_blank" className="text-brand font-semibold hover:underline">
            KVKK Aydınlatma Metni
          </Link>{' '}
          kapsamında test listesine eklenmek ve benimle iletişime geçilmesi için işlenmesini onaylıyorum.
        </span>
      </label>
      {errors.kvkkConsent?.message && <p className="text-xs text-red-600 font-medium">{errors.kvkkConsent.message}</p>}

      <TurnstileWidget
        onSuccess={(token) => setValue('turnstileToken', token, { shouldValidate: true })}
        onExpire={() => setValue('turnstileToken', '', { shouldValidate: true })}
        onError={() => setValue('turnstileToken', '', { shouldValidate: true })}
      />
      {errors.turnstileToken?.message && (
        <p className="text-center text-xs text-red-600 font-medium">{errors.turnstileToken.message}</p>
      )}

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
        className="w-full font-semibold"
      >
        {isSubmitting ? 'İletiliyor...' : 'Teste katılmak için başvur'}
      </Button>
    </form>
  );
}
