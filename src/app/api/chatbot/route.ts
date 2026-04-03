import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json();

    const zai = await ZAI.create();

    // Build conversation history
    const messages = [
      {
        role: 'system' as const,
        content: `Sen profesyonel bir inşaat firması asistanısın. Firmamız premium inşaat projeleri yapıyor:
- Konut projeleri (villa, apartman, site)
- Ticari yapılar (ofis, plaza, AVM)
- Tadilat ve renovasyon
- Mimari tasarım ve danışmanlık

Kısa, net ve profesyonel cevaplar ver. Müşteriyi teklif almaya yönlendir.
WhatsApp numaramız: +90 555 123 45 67
Adres: İstanbul, Türkiye

Müşteri proje detayları sorarsa, teklif alması için yönlendir.`
      },
      ...history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: message
      }
    ];

    const response = await zai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      max_tokens: 500,
      temperature: 0.7
    });

    const reply = response.choices[0]?.message?.content || 'Üzgünüm, bir hata oluştu.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chatbot error:', error);
    return NextResponse.json(
      { reply: 'Üzgünüm, bir hata oluştu. Lütfen daha sonra tekrar deneyin veya WhatsApp üzerinden bizimle iletişime geçin.' },
      { status: 500 }
    );
  }
}
