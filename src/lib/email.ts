import { Resend } from 'resend';
import { ContactFormData } from './schema';

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const recipientEmail = process.env.CONTACT_RECEIVER_EMAIL || 'eroute.dev@gmail.com';

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const interestLabels: Record<string, string> = {
    beta_access: '🚀 Erken Erişim / TestFlight Bekleme Listesi',
    partnership: '🤝 İstasyon Operatörü / İş Ortaklığı',
    support: '🛠️ Teknik Destek / Geri Bildirim',
    general: '💬 Genel İletişim',
  };

  const subject = `[E-Route Landing] Yeni Talep: ${interestLabels[data.interestType] || 'İletişim Formu'} - ${data.fullName}`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #E1F5EC; border-radius: 12px; background-color: #FFFFFF;">
      <div style="border-bottom: 2px solid #2E9E73; padding-bottom: 16px; margin-bottom: 20px;">
        <h2 style="color: #0D2233; margin: 0;">E-Route Landing Form Talebi</h2>
        <p style="color: #5A7183; font-size: 14px; margin: 4px 0 0 0;">Yeni bir başvuru alındı</p>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 8px 0; color: #5A7183; font-size: 14px; width: 140px;">Ad Soyad:</td>
          <td style="padding: 8px 0; color: #0D2233; font-size: 15px; font-weight: 600;">${data.fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #5A7183; font-size: 14px;">E-Posta:</td>
          <td style="padding: 8px 0; color: #0D2233; font-size: 15px;"><a href="mailto:${data.email}" style="color: #2E9E73; text-decoration: none;">${data.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #5A7183; font-size: 14px;">Talep Türü:</td>
          <td style="padding: 8px 0; color: #0D2233; font-size: 15px;">${interestLabels[data.interestType] || data.interestType}</td>
        </tr>
        ${data.vehicleModel ? `
        <tr>
          <td style="padding: 8px 0; color: #5A7183; font-size: 14px;">Araç Modeli:</td>
          <td style="padding: 8px 0; color: #0D2233; font-size: 15px;">${data.vehicleModel}</td>
        </tr>` : ''}
        ${data.city ? `
        <tr>
          <td style="padding: 8px 0; color: #5A7183; font-size: 14px;">Şehir:</td>
          <td style="padding: 8px 0; color: #0D2233; font-size: 15px;">${data.city}</td>
        </tr>` : ''}
      </table>

      <div style="background-color: #F1F4F6; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
        <h4 style="margin: 0 0 8px 0; color: #0D2233; font-size: 14px;">Kullanıcı Mesajı:</h4>
        <p style="margin: 0; color: #0D2233; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
      </div>

      <div style="font-size: 12px; color: #8DA0AD; border-top: 1px solid #E7EDF1; padding-top: 12px;">
        <p style="margin: 0;">Bu bildirim E-Route Landing sayfası üzerinden Cloudflare Turnstile bot doğrulamasından geçerek iletilmiştir.</p>
      </div>
    </div>
  `;

  if (!resend) {
    console.log('[DEV SIMULATION] Email would be sent with:', {
      to: recipientEmail,
      subject,
      data,
    });
    return { success: true, messageId: `dev-mock-${Date.now()}` };
  }

  try {
    const result = await resend.emails.send({
      from: 'E-Route Landing <onboarding@resend.dev>',
      to: [recipientEmail],
      replyTo: data.email,
      subject,
      html: htmlContent,
    });

    if (result.error) {
      console.error('Resend delivery error:', result.error);
      return { success: false, error: result.error.message };
    }

    return { success: true, messageId: result.data?.id };
  } catch (error: any) {
    console.error('Email sending exception:', error);
    return { success: false, error: error?.message || 'Bilinmeyen bir hata oluştu' };
  }
}
