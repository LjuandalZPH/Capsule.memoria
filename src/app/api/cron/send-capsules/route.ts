import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

// Cliente administrativo con permisos completos para omitir RLS en el servidor
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET(request: Request) {
  // 1. Validar que la petición venga autorizada con el token secreto
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  try {
    const now = new Date().toISOString();

    // 2. Buscar cartas listas para entregar
    const { data: capsules, error: fetchError } = await supabaseAdmin
      .from('capsules')
      .select('*')
      .eq('is_sent', false)
      .lte('unlock_date', now);

    if (fetchError) throw fetchError;

    if (!capsules || capsules.length === 0) {
      return NextResponse.json({ message: 'No hay cápsulas pendientes por enviar.' });
    }

    const results = [];

    // 3. Enviar cada correo mediante Resend
    for (const capsule of capsules) {
      const emailResponse = await resend.emails.send({
        from: 'Capsule.memoria <onboarding@resend.dev>',
        to: [capsule.recipient_email],
        subject: `[CÁPSULA DESBLOQUEADA]: ${capsule.title}`,
        html: `
          <div style="font-family: monospace; background-[#EBE5DB]; padding: 20px; border: 2px solid #1C1B1A;">
            <h2>${capsule.title}</h2>
            <p>${capsule.content}</p>
          </div>
        `,
      });

      if (emailResponse.error) {
        results.push({ id: capsule.id, status: 'error', error: emailResponse.error });
        continue;
      }

      // 4. Marcar como enviada
      await supabaseAdmin
        .from('capsules')
        .update({ is_sent: true })
        .eq('id', capsule.id);

      results.push({ id: capsule.id, status: 'sent' });
    }

    return NextResponse.json({ processed: results.length, details: results });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}