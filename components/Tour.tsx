/* Chicago City Tour section: hidden until launch (remove `hidden` here and on the footer link to show it).
   The 3D map script is loaded by site.js only when this section is visible. */
export default function Tour() {
  return (
    <section className="tour" id="tour" hidden aria-labelledby="tour-title">
      <div className="tour__map" id="tourMap">
        <svg preserveAspectRatio="xMidYMid slice" role="img" aria-label="Animated 3D map of downtown Chicago: a GoBus coach drives the City Tour route past Michigan Ave and Monroe, Cloud Gate, Navy Pier, the Chicago Riverwalk, Willis Tower and Museum Campus"></svg>
      </div>
      <div className="wrap tour__in">
        <div className="tour__content rv">
          <span className="tag tour__tag">✶ Coming April 2027<i className="tour__cd" id="tourCd" hidden></i></span>
          <h2 id="tour-title">The Chicago{" "}<em className="nl">City Tour.</em></h2>
          <p className="lead">A guided sightseeing loop through downtown Chicago, departing daily from Michigan Ave & Monroe St.</p>
          <ul className="stats">
            <li><b>90 min</b><span>Guided loop</span></li>
            <li><b>18+</b><span>Landmarks</span></li>
            <li><b>4 daily</b><span>Departures</span></li>
            <li><b>$45</b><span>Adult ticket</span></li>
          </ul>
          <div className="tour__route">
            <p className="tour__rl">On the route</p>
            <ol>
              <li className="is-start">Michigan & Monroe</li>
              <li>Cloud Gate</li>
              <li>Navy Pier</li>
              <li>Riverwalk</li>
              <li>Willis Tower</li>
              <li>Museum Campus</li>
            </ol>
          </div>
          <form className="form notify" data-form="">
            <label htmlFor="wl"><span className="tour__bell" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg></span>Get notified when tickets go on sale</label>
            <div className="row">
              <input id="wl" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />{" "}
              <button className="btn btn--red" type="submit"><span className="btn__tx">Notify me</span><span className="btn__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span></button>
            </div>
            <div className="form__ok" role="status">You're on the list. We'll email you before launch.</div>
          </form>
          <p className="note-s">Map is illustrative. Final route and stops are confirmed before launch.</p>
        </div>
      </div>
    </section>

  );
}
