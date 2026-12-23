import type { Settings } from '@/lib/types';
import { type Anchors, href } from '@/lib/site';
import { ArrowSvg, BtnIc } from './icons';
import { Honeypot } from './HeroQuoteCard';

const WA_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.95 3.84zm4.5-6.13c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.96-.15.17-.29.19-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" /></svg>
);
const Ico = ({ children }: { children: React.ReactNode }) => (
  <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg></i>
);

/* Contact page: WhatsApp / email card + "Send us a message" form (POST /contact, see site.js). */
export default function ContactCard({ settings, anchors }: { settings: Settings; anchors: Anchors }) {
  const wa = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hi GoBus, I have a question about a charter bus.')}`;
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="bk__head rv">
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title">Talk to the{' '}<em className="nl">GoBus team.</em></h2>
          <p className="lead">Message us on WhatsApp, send an email or leave a note below. We&apos;re happy to help with any question about your trip.</p>
        </div>
        <div className="ct rv">
          <aside className="ct__info" aria-label="Contact details">
            <span className="bk__logo"><span className="logo gbl" aria-hidden="true"></span></span>
            <h3>Questions?{' '}<em>Just ask.</em></h3>
            <p>The fastest way to reach us is WhatsApp. Tap the button and your chat opens in the app.</p>
            <a className="ct__wa" href={wa} target="_blank" rel="noopener">{WA_ICON}<span><b>Chat on WhatsApp</b><small>Opens the WhatsApp app</small></span><span className="ct__go" aria-hidden="true"><ArrowSvg /></span></a>
            <ul className="ct__list">
              <li><a className="ct__row" href={`mailto:${settings.email}`}><Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Ico><span><small>Email</small><b>{settings.email}</b></span></a></li>
              <li><span className="ct__row"><Ico><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Ico><span><small>Service area</small><b>{settings.serviceArea}</b></span></span></li>
            </ul>
          </aside>
          <form className="ct__form form" data-form="" data-source="contact" noValidate aria-labelledby="ct-form-title">
            <h3 id="ct-form-title">Send us a message</h3>
            <p>Fill in your details and we&apos;ll get back to you by email or phone.</p>
            <div className="ct__grid">
              <div className="field"><label htmlFor="ct-name">Full name{' '}<i className="req" aria-hidden="true">*</i></label><input id="ct-name" name="name" autoComplete="name" placeholder="e.g. Jordan Lee" required /></div>
              <div className="field"><label htmlFor="ct-email">Email{' '}<i className="req" aria-hidden="true">*</i></label><input id="ct-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
              <div className="field"><label htmlFor="ct-phone">Phone</label><input id="ct-phone" name="phone" type="tel" autoComplete="tel" placeholder="(312) 000-0000" /></div>
              <div className="field"><label htmlFor="ct-subject">Subject</label><input id="ct-subject" name="subject" placeholder="e.g. Question about a trip" /></div>
              <div className="field ct__full"><label htmlFor="ct-msg">Message{' '}<i className="req" aria-hidden="true">*</i></label><textarea id="ct-msg" name="message" placeholder="How can we help?" required></textarea></div>
              <Honeypot />
            </div>
            <div className="ct__send"><button className="btn btn--red" type="submit"><span className="btn__tx">Send message</span><BtnIc /></button><small>Need a price?{' '}<a href={href(anchors, 'quote')}>Request a free quote</a>.</small></div>
            <div className="form__err" role="alert" hidden></div>
            <div className="form__ok" role="status">Thanks for your message. We&apos;ll get back to you soon.</div>
          </form>
        </div>
      </div>
    </section>
  );
}
