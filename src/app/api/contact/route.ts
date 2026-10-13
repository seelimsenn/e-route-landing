import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/schema';
import { verifyTurnstileToken } from '@/lib/turnstile';
import { sendContactEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod schema validation
    const validationResult = contactFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Form doğrulaması başarısız oldu.',
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // 2. Cloudflare Turnstile token validation
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || undefined;
    const turnstileCheck = await verifyTurnstileToken(data.turnstileToken, ip);

    if (!turnstileCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Güvenlik doğrulaması (Cloudflare Turnstile) başarısız oldu. Lütfen tekrar deneyin.',
        },
        { status: 403 }
      );
    }

    // 3. Send email
    const emailResult = await sendContactEmail(data);

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Mesajınız iletilemedi. Lütfen tekrar deneyin veya eroute.dev@gmail.com adresine yazın.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Sunucu tarafında beklenmeyen bir hata oluştu.',
      },
      { status: 500 }
    );
  }
}
