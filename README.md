# Gyan Kumbh Tourism & Hospitality

Website for Kumbh tours to Haridwar, Prayagraj, Nashik and Ujjain. Built with React, TypeScript, Vite and Tailwind CSS.

```sh
npm install
npm run dev      # local site
npm run build    # production build in dist/
npm run lint
```

## Where enquiries go

Copy `.env.example` to `.env.local` for local work, and set the same two values in Vercel for the live site. Redeploy after changing them.

| Setting | What it does |
| --- | --- |
| `VITE_ENQUIRY_EMAIL` | Receives every enquiry by email, through [FormSubmit](https://formsubmit.co) |
| `VITE_WHATSAPP_NUMBER` | Opens in WhatsApp with the enquiry filled in. Country code first, digits only. Defaults to the number in `src/lib/enquiry.ts` |

FormSubmit emails an activation link the first time the form is used on a site. Enquiries are not delivered by email until someone clicks it.

WhatsApp opens on the visitor's device with the details typed in, and the visitor presses send.

## Changing the content

Cities, travel details and bathing dates are in `src/data/kumbh.ts`. Packing tips and common questions are in `src/components/PilgrimGuide.tsx`. Photos are in `src/assets/`.
