import type { Service, Settings } from '@/lib/types';
import { telHref } from '@/lib/site';
import { Dd, Honeypot } from './HeroQuoteCard';

/* "Request a free quote": calendar -> pickup time -> trip details (behaviour in site.js,
   POST /quotes with source "calendar"). The Service list comes from the services API. */
export default function QuoteSection({ settings, services, service: wanted = 'Corporate' }: { settings: Settings; services: Service[]; service?: string }) {
  const names = services.map((s) => s.serviceName);
  const service = names.includes(wanted) ? wanted : names[0] || 'Other';
  const options = [...names.filter((n) => n !== 'Other'), 'Other'].join('|');
  return (
    <section className="section section--join" id="quote" aria-labelledby="quote-title">
      <div className="wrap">
        <div className="bk__head rv">
          <p className="eyebrow">Free charter bus quote</p>
          <h2 id="quote-title">Request a{" "}<em className="nl">free quote.</em></h2>
          <p className="lead">Pick your trip date and pickup time, add a few details, and we'll reply with pricing and availability.</p>
        </div>
    
        <div className="bk rv">
          <aside className="bk__info">
            <span className="bk__logo"><span className="logo gbl" aria-hidden="true"></span></span>
            <h3 className="bk__title">Charter bus quote</h3>
            <ul className="bk__meta">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Takes about 2 minutes</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>Free, no obligation</li>
              <li className="bk__when" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg><span></span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>Chicago & suburbs (Central Time)</li>
            </ul>
            <p className="bk__desc">Tell us when and where your group is travelling. We'll match the right coach and driver and send one clear price.</p>
            <div className="bk__contact"><small>Prefer to talk it through?</small><a href={telHref(settings.phoneE164)}>{settings.phone}</a><a href={`mailto:${settings.email}`}>{settings.email}</a></div>
          </aside>
    
          <form className="bk__main form" data-form="" data-source="calendar" noValidate>
            <input type="hidden" id="date" name="date" required />{" "}
            <input type="hidden" id="time" name="time" required />{" "}
            <input type="hidden" name="trip" defaultValue="One way" />
            <div className="bk__type"><div className="hq__trips bk__trips" data-hint="bkHint" role="radiogroup" aria-label="Trip type"><button type="button" className="hq__trip" role="radio" data-trip-type="oneway" data-value="One way" aria-checked="true" tabIndex={0}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg><span>One way</span></button><button type="button" className="hq__trip" role="radio" data-trip-type="roundtrip" data-value="Round trip" aria-checked="false" tabIndex={-1}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3" /></svg><span>Round trip</span></button><button type="button" className="hq__trip" role="radio" data-trip-type="hourly" data-value="Hourly" aria-checked="false" tabIndex={-1}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg><span>Hourly</span></button></div><p className="bk__hint" id="bkHint" aria-live="polite">One way: a single ride from your pickup to your drop-off.</p></div>
    
            <div className="bk__step" data-step="1">
              <h3 className="bk__h"><span data-l="" data-oneway="Select your trip date & pickup time" data-roundtrip="Select your departure date & pickup time" data-hourly="Select your date & start time">Select your trip date & pickup time</span></h3>
              <div className="bk__pick">
                <div className="bk__cal">
                  <div className="bk__month">
                    <button type="button" className="bk__nav" data-m="-1" aria-label="Previous month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
                    <p className="bk__mlabel" aria-live="polite"></p>
                    <button type="button" className="bk__nav" data-m="1" aria-label="Next month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
                  </div>
                  <div className="bk__dow" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                  <div className="bk__days" role="grid" aria-label="Trip date"></div>
                  <p className="bk__tz"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>Pickup times are in Chicago time (CT)</p>
                </div>
                <div className="bk__times" hidden>
                  <p className="bk__day"></p>
                  <div className="bk__slots" data-lenis-prevent="" role="listbox" aria-label="Pickup time"></div>
                </div>
              </div>
            </div>
    
            <div className="bk__step" data-step="2" hidden>
              <button type="button" className="bk__back" aria-label="Back to date and time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
              <h3 className="bk__h">Enter your trip details</h3>
              <div className="bk__grid">
                <div className="field"><label htmlFor="name">Full name{" "}<i className="req" aria-hidden="true">*</i></label><input id="name" name="name" autoComplete="name" placeholder="e.g. Jordan Lee" required /></div>
                <div className="field"><label htmlFor="email">Email{" "}<i className="req" aria-hidden="true">*</i></label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
                <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(312) 000-0000" /></div>
                <div className="field"><label htmlFor="pax">Passengers{" "}<i className="req" aria-hidden="true">*</i></label><input id="pax" name="pax" type="number" min="1" inputMode="numeric" placeholder="e.g. 40" required /></div>
                <div className="field"><label htmlFor="pickup"><span data-l="" data-oneway="Pickup location" data-hourly="Start location">Pickup location</span>{" "}<i className="req" aria-hidden="true">*</i></label><input id="pickup" data-loc="" autoComplete="off" name="pickup" placeholder="Search an address or place" required /></div>
                <div className="field" data-show="oneway roundtrip"><label htmlFor="drop"><span data-l="" data-oneway="Drop-off location" data-roundtrip="Destination">Drop-off location</span>{" "}<i className="req" aria-hidden="true">*</i></label><input id="drop" data-loc="" autoComplete="off" name="drop" placeholder="Search where you're going" required /></div>
                <div className="field dd" data-dd="list" data-options="4 hours|5 hours|6 hours|8 hours|10 hours|12 hours|Not sure yet" data-required="" data-show="hourly"><label htmlFor="bk-hours">Hours needed{" "}<i className="req" aria-hidden="true">*</i></label><button className="dd__btn" type="button" id="bk-hours" aria-haspopup="true" aria-expanded="false"><span className="dd__tx is-ph">Select hours</span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg></button><input type="hidden" name="hours" defaultValue="" /><div className="dd__pop" data-lenis-prevent="" hidden></div></div>
                <div className="field dd" data-dd="date" data-required="" data-show="roundtrip"><label htmlFor="bk-rdate">Return date{" "}<i className="req" aria-hidden="true">*</i></label><button className="dd__btn" type="button" id="bk-rdate" aria-haspopup="true" aria-expanded="false"><span className="dd__tx is-ph">Select a date</span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg></button><input type="hidden" name="return_date" defaultValue="" /><div className="dd__pop" data-lenis-prevent="" hidden></div></div>
                <div className="field dd" data-dd="time" data-required="" data-show="roundtrip"><label htmlFor="bk-rtime">Return pickup time{" "}<i className="req" aria-hidden="true">*</i></label><button className="dd__btn" type="button" id="bk-rtime" aria-haspopup="true" aria-expanded="false"><span className="dd__tx">5:00 PM</span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg></button><input type="hidden" name="return_time" defaultValue="17:00" /><div className="dd__pop" data-lenis-prevent="" hidden></div></div>
                <div className="field"><label htmlFor="bk-stops"><span data-l="" data-oneway="Stops along the way" data-hourly="Planned stops">Stops along the way</span>{" "}<small className="hq__opt">optional</small></label><input id="bk-stops" name="stops" data-stops="" data-ph-oneway="e.g. pick up at a hotel first" data-ph-roundtrip="Any stops out or back" data-ph-hourly="List your stops in order" placeholder="e.g. pick up at a hotel first" /></div>
                <Dd kind="list" id="service" name="service" label="Service" options={options} text={service} value={service} />
                <div className="field bk__full"><label htmlFor="notes">Special request{" "}<small className="hq__opt">optional</small></label><textarea id="notes" name="notes" maxLength={3000} placeholder="Another service, luggage, accessibility needs or anything else you need"></textarea></div>
              </div>
              <div className="bk__submit"><button className="btn btn--red" type="submit"><span className="btn__tx">Request my free quote</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span></button><small className="fine">No obligation. We reply with pricing and availability.</small></div>
              <Honeypot />
              <div className="form__err" role="alert" hidden></div>
              <div className="form__ok" role="status">Thanks. We received your request and will reply with a quote soon.</div>
            </div>
          </form>
        </div>
      </div>
    </section>
    
  );
}
