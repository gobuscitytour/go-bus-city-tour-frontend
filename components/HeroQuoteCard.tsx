import { ChevronSvg, BtnIc } from './icons';

/* Hero "Request a charter bus quote" card. Static markup; behaviour (trip-type buttons,
   dropdowns, location search, POST /quotes with source "hero") is in public/assets/js/site.js. */

const HOURS = '4 hours|5 hours|6 hours|8 hours|10 hours|12 hours|Not sure yet';

function TripButtons() {
  return (
    <>
      <button type="button" className="hq__trip" role="radio" data-trip-type="oneway" data-value="One way" aria-checked="true" tabIndex={0}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg><span>One way</span></button>
      <button type="button" className="hq__trip" role="radio" data-trip-type="roundtrip" data-value="Round trip" aria-checked="false" tabIndex={-1}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3" /></svg><span>Round trip</span></button>
      <button type="button" className="hq__trip" role="radio" data-trip-type="hourly" data-value="Hourly" aria-checked="false" tabIndex={-1}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg><span>Hourly</span></button>
    </>
  );
}
export { TripButtons };

/** Custom dropdown field (.dd) writing to a hidden input. */
export function Dd(props: {
  kind: 'list' | 'date' | 'time';
  id: string;
  name: string;
  label: React.ReactNode;
  required?: boolean;
  show?: string;
  options?: string;
  text: string;
  placeholder?: boolean;
  value?: string;
}) {
  const { kind, id, name, label, required, show, options, text, placeholder, value = '' } = props;
  return (
    <div
      className="field dd"
      data-dd={kind}
      {...(options ? { 'data-options': options } : {})}
      {...(required ? { 'data-required': '' } : {})}
      {...(show ? { 'data-show': show } : {})}
    >
      <label htmlFor={id}>{label}{required ? <>{' '}<i className="req" aria-hidden="true">*</i></> : null}</label>
      <button className="dd__btn" type="button" id={id} aria-haspopup="true" aria-expanded="false"><span className={placeholder ? 'dd__tx is-ph' : 'dd__tx'}>{text}</span><ChevronSvg /></button>
      <input type="hidden" name={name} defaultValue={value} />
      <div className="dd__pop" data-lenis-prevent="" hidden></div>
    </div>
  );
}
export const HOURS_OPTIONS = HOURS;

/** Honeypot: must stay empty (bots fill it). Hidden from people and assistive tech. */
export const Honeypot = () => (
  <input type="text" name="website" defaultValue="" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
);

export default function HeroQuoteCard() {
  return (
    <div className="hq">
      <p className="hq__title">Request a charter bus{' '}<em>quote.</em></p>
      <p className="hq__lead" id="hqHint" aria-live="polite">One way: a single ride from your pickup to your drop-off.</p>
      <form className="form hq__form" data-form="" data-source="hero" aria-label="Request a charter bus quote">
        <div className="hq__trips" data-hint="hqHint" role="radiogroup" aria-label="Trip type"><TripButtons /></div>
        <div className="hq__grid">
          <input type="hidden" name="trip" defaultValue="One way" />
          <div className="field hq__full"><label htmlFor="hq-pickup"><span data-l="" data-hourly="Start location" data-oneway="Pickup location">Pickup location</span>{' '}<i className="req" aria-hidden="true">*</i></label><input id="hq-pickup" data-loc="" autoComplete="off" name="pickup" placeholder="Search an address or place" required /></div>
          <div className="field" data-show="oneway roundtrip"><label htmlFor="hq-drop"><span data-l="" data-roundtrip="Destination" data-oneway="Drop-off location">Drop-off location</span>{' '}<i className="req" aria-hidden="true">*</i></label><input id="hq-drop" data-loc="" autoComplete="off" name="drop" placeholder="Search where you're going" required /></div>
          <Dd kind="list" id="hq-hours" name="hours" label="Hours needed" required show="hourly" options={HOURS} text="Select hours" placeholder />
          <div className="field"><label htmlFor="hq-pax">Passengers{' '}<i className="req" aria-hidden="true">*</i></label><input id="hq-pax" name="pax" type="number" min="1" max="500" inputMode="numeric" placeholder="e.g. 40" required /></div>
          <Dd kind="date" id="hq-date" name="date" required label={<span data-l="" data-roundtrip="Departure date" data-hourly="Date" data-oneway="Trip date">Trip date</span>} text="Select a date" placeholder />
          <Dd kind="time" id="hq-time" name="time" required label={<span data-l="" data-hourly="Start time" data-oneway="Pickup time">Pickup time</span>} text="9:00 AM" value="09:00" />
          <Dd kind="date" id="hq-rdate" name="return_date" required show="roundtrip" label="Return date" text="Select a date" placeholder />
          <Dd kind="time" id="hq-rtime" name="return_time" required show="roundtrip" label="Return pickup time" text="5:00 PM" value="17:00" />
          <div className="field"><label htmlFor="hq-stops"><span data-l="" data-hourly="Planned stops" data-oneway="Stops along the way">Stops along the way</span>{' '}<small className="hq__opt">optional</small></label><input id="hq-stops" name="stops" data-stops="" data-ph-oneway="e.g. pick up at a hotel first" data-ph-roundtrip="Any stops out or back" data-ph-hourly="List your stops in order" placeholder="e.g. pick up at a hotel first" /></div>
          <div className="field"><label htmlFor="hq-name">Full name{' '}<i className="req" aria-hidden="true">*</i></label><input id="hq-name" name="name" autoComplete="name" required /></div>
          <div className="field"><label htmlFor="hq-email">Email{' '}<i className="req" aria-hidden="true">*</i></label><input id="hq-email" name="email" type="email" autoComplete="email" required /></div>
          <div className="field"><label htmlFor="hq-phone">Phone</label><input id="hq-phone" name="phone" type="tel" autoComplete="tel" placeholder="(312) 000-0000" /></div>
          <div className="field hq__full"><label htmlFor="hq-notes">Special request{' '}<small className="hq__opt">optional</small></label><input id="hq-notes" name="notes" maxLength={3000} autoComplete="off" placeholder="Another service or anything else you need" /></div>
          <Honeypot />
          <div className="hq__send"><button className="btn btn--red" type="submit"><span className="btn__tx">Get my free quote</span><BtnIc /></button></div>
        </div>
        <div className="form__err" role="alert" hidden></div>
        <div className="form__ok" role="status">Thanks. We received your trip details and will reply with a quote soon.</div>
      </form>
    </div>
  );
}
