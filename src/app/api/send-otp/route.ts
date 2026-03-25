import { Resend } from 'resend';
import { NextResponse } from 'next/server';
// مفتاحك الخاص من Resend
const resend = new Resend('re_7v7esHXi_LSseB7cVUrs5SeSbcW8jPnWJ');
export async function POST(request: Request) {
  try {
    const { email, otpCode } = await request.json();
    const data = await resend.emails.send({
      from: 'Alfohod <onboarding@resend.dev>', 
      to: [email],
      subject: 'كود التحقق الخاص بمتجر الفهد 🐆',
      html: `
        <div dir="rtl" style="font-family: sans-serif; text-align: center; padding: 30px; border: 2px solid #0066FF; border-radius: 30px; max-width: 500px; margin: auto;">
          <h1 style="color: #0066FF; font-size: 28px;">مرحباً بك في الفهد!</h1>
          <p style="font-size: 18px; color: #333;">أنت على بعد خطوة واحدة من الانضمام إلينا.</p>
          <p style="font-size: 16px; font-weight: bold; margin-top: 20px;">كود التحقق الخاص بك هو:</p>
          <div style="background: #f0f7ff; padding: 20px; font-size: 40px; font-weight: 900; letter-spacing: 15px; color: #0066FF; border-radius: 20px; margin: 20px 0; border: 1px dashed #0066FF;">
            ${otpCode}
          </div>
          <p style="color: #888; font-size: 14px;">هذا الكود صالح لمدة 10 دقائق. إذا لم تطلب هذا الكود، يرجى تجاهل الإيميل.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
          <p style="font-size: 12px; color: #aaa;">متجر الفهد - فخامة الاختيار وسرعة التنفيذ</p>
        </div>
      `,
    });
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, error });
  }
}
