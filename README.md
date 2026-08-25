# ⏳ Capsule.memoria `[v1.0.0]`

> *A time-delayed message portal wrapped in nostalgic Y2K aesthetics.*

**Capsule.memoria** es una aplicación web interactiva que permite a los usuarios redactar cartas digitales y programar su entrega en el futuro. Construida sobre una arquitectura sin servidor (*serverless*) con **Next.js**, **Supabase** y automatización mediante **Vercel Cron Jobs** y **Resend**.

---

## 💾 Stack Tecnológico

* **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript)
* **Estilos:** [Tailwind CSS](https://tailwindcss.com/) (Diseño personalizado Y2K / Brutalismo suave)
* **Base de Datos & Auth:** [Supabase](https://supabase.com/) (PostgreSQL + RLS Policies)
* **Servicio de Email:** [Resend](https://resend.com/)
* **Automatización:** Vercel Cron Jobs

---

## 🛠️ Arquitectura del Sistema

```text
┌────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Frontend     │ ───> │  Supabase DB    │ <─── │ Vercel Cron Job │
│ (Formulario)   │      │  (public.capsules)│     │  (Cada Hora)    │
└────────────────┘      └─────────────────┘      └────────┬────────┘
                                                          │
                                                          ▼
                                                 ┌─────────────────┐
                                                 │   Resend API    │
                                                 │ (Entrega Email) │
                                                 └─────────────────┘