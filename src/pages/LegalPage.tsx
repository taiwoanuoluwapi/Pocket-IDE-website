import type { ReactNode } from 'react';
import { SUPPORT_URL } from '../lib/site';
import { PageShell } from './PageShell';

const UPDATED = '15 December 2026';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#c4c7cf]">{children}</div>
    </section>
  );
}

const contact = (
  <a href={SUPPORT_URL} className="text-[#a8c7fa] underline">
    contact us
  </a>
);

export function TermsPage() {
  return (
    <PageShell title="Terms">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Terms</h1>
      <p className="mt-2 text-sm text-[#9ba0a9]">Last updated {UPDATED}</p>

      <Section title="What Pocket IDE is">
        <p>
          Pocket IDE is an app that lets you work with your own Antigravity account from your phone. It is not affiliated with or
          endorsed by Google. You need your own Antigravity sign-in; Pocket IDE does not sell, share or include Antigravity, Gemini or
          any Google plan.
        </p>
      </Section>

      <Section title="Premium">
        <p>
          Premium is billed weekly, monthly (₦7,000) or yearly (₦70,000) (the amount shown at checkout is what you pay). It removes the Free plan&apos;s
          limits and adds Premium features in the app. Each payment is a single payment through Paystack, by card, bank transfer, USSD
          or any other method Paystack offers, and buys one period of Premium. If you pay by card, Paystack keeps the card so that
          Premium renews automatically at the end of each period; if you pay another way, we remind you before Premium ends.
        </p>
        <p>
          You can turn automatic renewal off, or remove your saved card, at any time from your{' '}
          <a href="/account" className="text-[#a8c7fa] underline">account page</a>. Premium then stays on until the end of the time
          you have paid for, and your card won&apos;t be charged again. Renewing early adds a full period to the time you have left.
        </p>
      </Section>

      <Section title="No refunds">
        <p>
          All payments are final and are not refunded, including for a period you only partly used. You can turn automatic renewal
          off at any time so the next payment isn&apos;t taken, and Premium stays on until the end of the period you paid for. If you were charged twice or
          charged by mistake, {contact} and we will sort it out.
        </p>
      </Section>

      <Section title="Using Pocket IDE">
        <p>
          You are responsible for the code, repositories and accounts you connect, and for following the terms of the services you use
          through Pocket IDE (including Antigravity, GitHub and any connected apps). We may change features or these terms; if a change
          affects what you pay for, we will tell you before your next payment.
        </p>
        <p>Pocket IDE is provided as it is, without warranties, to the extent the law allows.</p>
      </Section>
    </PageShell>
  );
}

export function PrivacyPage() {
  return (
    <PageShell title="Privacy">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Privacy</h1>
      <p className="mt-2 text-sm text-[#9ba0a9]">Last updated {UPDATED}</p>

      <Section title="What we keep">
        <p>
          When you sign in with GitHub we receive your GitHub user id, username, name and public email address. For Premium we keep
          your plan, when it renews or ends, the email used for receipts and Paystack&apos;s payment references. If you pay by card we also keep Paystack&apos;s
          reusable code for that card, its brand, last four digits and expiry date, so it can be charged when Premium renews.
        </p>
        <p className="mt-3">
          To count how many people use Pocket IDE, the app tells us once a day that your GitHub account opened it. We keep your GitHub
          user id and username, your public email address if you have one, the kind of phone (Android or iPhone), the app version, and
          the days you opened the app. We use this only to count users and see which versions are in use; we don&apos;t sell it or use
          it for ads.
        </p>
        <p className="mt-3">This is stored with Supabase, our database provider.</p>
      </Section>

      <Section title="Payments">
        <p>
          Card details go straight to Paystack, which processes the payment. We never see or store your full card number; we only
          keep the code Paystack gives us to charge the same card again when Premium renews, which you can remove from your account
          page.
        </p>
      </Section>

      <Section title="Your code and chats">
        <p>
          Chats between the app and your machine travel end to end encrypted through our relay, which cannot read them. Your code lives
          in your own GitHub repositories and machines. Your Antigravity sign-in stays on your machine and is never sent to us.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          You can sign out at any time. To have your account data deleted, {contact}; any saved card is removed and automatic renewal stops first.
        </p>
      </Section>
    </PageShell>
  );
}
