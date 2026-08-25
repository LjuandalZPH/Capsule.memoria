'use client';

import { useState } from 'react';
import { supabase } from '@/lib/Supabase';

export default function HomePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [unlockDate, setUnlockDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const selectedDate = new Date(unlockDate);
      if (selectedDate <= new Date()) {
        throw new Error('La fecha de desbloqueo debe ser en el futuro.');
      }

      const { error: insertError } = await supabase.from('capsules').insert([
        {
          title,
          content,
          recipient_email: recipientEmail,
          unlock_date: selectedDate.toISOString(),
          is_sent: false,
        },
      ]);

      if (insertError) throw insertError;

      setSuccess(true);
      setTitle('');
      setContent('');
      setRecipientEmail('');
      setUnlockDate('');
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al guardar la cápsula.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#EBE5DB] text-[#1C1B1A] font-mono flex flex-col items-center justify-center p-4 sm:p-8">
      
      {/* Ventana Flotante Estilo OS Retro */}
      <div className="w-full max-w-2xl bg-[#D6CFC4] border-2 border-[#1C1B1A] shadow-[6px_6px_0px_0px_rgba(28,27,26,1)]">
        
        {/* Barra de Título de la Ventana */}
        <div className="bg-[#1C1B1A] text-[#EBE5DB] px-3 py-2 flex items-center justify-between cursor-default">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-[#EBE5DB] border border-[#1C1B1A]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Capsule.memoria v1.0 — Future_Mail.exe
            </span>
          </div>
          {/* Botones Retro de Ventana */}
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 border border-[#EBE5DB] flex items-center justify-center text-[10px] leading-none">_</div>
            <div className="w-4 h-4 border border-[#EBE5DB] flex items-center justify-center text-[10px] leading-none">□</div>
            <div className="w-4 h-4 border border-[#EBE5DB] flex items-center justify-center text-[10px] leading-none">×</div>
          </div>
        </div>

        {/* Cuerpo Interno de la Ventana */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Header con Tipografía Editorial / Serif Retro */}
          <div className="border-b-2 border-[#1C1B1A] pb-4 text-center">
            <h1 className="font-serif text-4xl sm:text-5xl tracking-tight italic font-bold">
              Capsule.memoria
            </h1>
            <p className="text-xs uppercase tracking-wider text-[#57534E] mt-2">
              [ Guardando pensamientos para el mañana ]
            </p>
          </div>

          {/* Mensaje de Éxito */}
          {success && (
            <div className="p-3 bg-[#C8E6C9] border-2 border-[#1C1B1A] text-xs font-bold text-[#1B5E20]">
              ✓ [SUCCESS]: Tu cápsula del tiempo ha sido sellada en el tiempo.
            </div>
          )}

          {/* Mensaje de Error */}
          {error && (
            <div className="p-3 bg-[#FFCDD2] border-2 border-[#1C1B1A] text-xs font-bold text-[#B71C1C]">
              ✕ [ERROR]: {error}
            </div>
          )}

          {/* Formulario Estilo Consola Retro */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Campo Título */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                &gt; Título_de_la_Carta:
              </label>
              <input
                type="text"
                required
                placeholder="Ej: Reflexiones al terminar la carrera..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#EBE5DB] border-2 border-[#1C1B1A] px-3 py-2 text-xs focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(28,27,26,1)] transition-all placeholder-[#8C8275]"
              />
            </div>

            {/* Campo Correo */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                &gt; Destinatario_Email:
              </label>
              <input
                type="email"
                required
                placeholder="tu-correo@ejemplo.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                className="w-full bg-[#EBE5DB] border-2 border-[#1C1B1A] px-3 py-2 text-xs focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(28,27,26,1)] transition-all placeholder-[#8C8275]"
              />
            </div>

            {/* Campo Fecha */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                &gt; Fecha_de_Desbloqueo:
              </label>
              <input
                type="datetime-local"
                required
                value={unlockDate}
                onChange={(e) => setUnlockDate(e.target.value)}
                className="w-full bg-[#EBE5DB] border-2 border-[#1C1B1A] px-3 py-2 text-xs focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(28,27,26,1)] transition-all text-[#1C1B1A]"
              />
            </div>

            {/* Campo Mensaje */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                &gt; Contenido_de_la_Cápsula:
              </label>
              <textarea
                required
                rows={5}
                placeholder="Escribe aquí el mensaje para tu yo del futuro..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[#EBE5DB] border-2 border-[#1C1B1A] px-3 py-2 text-xs focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(28,27,26,1)] transition-all resize-none placeholder-[#8C8275]"
              />
            </div>

            {/* Botón Estilo Botón OS 90s */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#EBE5DB] border-2 border-[#1C1B1A] py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#1C1B1A] hover:text-[#EBE5DB] active:translate-x-[2px] active:translate-y-[2px] shadow-[4px_4px_0px_0px_rgba(28,27,26,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? '[ PROCESANDO_Y_SELLANDO... ]' : '[ SELLAR Y PROGRAMAR CÁPSULA ]'}
            </button>
          </form>

        </div>

        {/* Footer de la Ventana */}
        <div className="border-t-2 border-[#1C1B1A] bg-[#C8C1B4] px-4 py-2 text-[10px] text-[#57534E] flex justify-between uppercase">
          <span>Status: IDLE</span>
          <span>Secured with Supabase</span>
        </div>

      </div>
    </main>
  );
}