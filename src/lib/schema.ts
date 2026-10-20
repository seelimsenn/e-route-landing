import { z } from 'zod';

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Lütfen adınızı ve soyadınızı eksiksiz girin')
    .max(80, 'Ad soyad en fazla 80 karakter olabilir'),
  email: z
    .string()
    .email('Geçerli bir e-posta adresi giriniz'),
  vehicleModel: z
    .string()
    .max(80, 'Araç modeli en fazla 80 karakter olabilir')
    .optional(),
  city: z
    .string()
    .max(80, 'Şehir en fazla 80 karakter olabilir')
    .optional(),
  deviceModel: z
    .string()
    .max(80, 'Telefon modeli en fazla 80 karakter olabilir')
    .optional(),
  message: z
    .string()
    .min(10, 'Mesajınız en az 10 karakter olmalıdır')
    .max(1000, 'Mesajınız en fazla 1000 karakter olabilir'),
  interestType: z
    .enum(['beta_access', 'android_test', 'partnership', 'support', 'general'], {
      errorMap: () => ({ message: 'Lütfen bir konu türü seçiniz' }),
    })
    .default('beta_access'),
  kvkkConsent: z
    .boolean()
    .refine((val) => val === true, {
      message: 'KVKK Aydınlatma Metnini onaylamanız gerekmektedir',
    }),
  turnstileToken: z
    .string()
    .min(1, 'Lütfen bot doğrulaması gerçekleştirin'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
