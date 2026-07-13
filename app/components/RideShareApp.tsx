"use client";

import { FormEvent, useMemo, useState } from "react";

type View = "home" | "find" | "offer";

const GITHUB_PAGES_BASE = "/UIUX-mini-project";

function appHref(path: string) {
  if (typeof window !== "undefined" && window.location.hostname.endsWith("github.io")) {
    return `${GITHUB_PAGES_BASE}${path}`;
  }
  return path;
}

const rides = [
  { from: "Chennai", to: "Bengaluru", time: "07:30 AM", arrive: "02:00 PM", price: 450, seats: 3, driver: "Arjun Kumar", rating: 4.9, trips: 124, car: "Hyundai Creta", tag: "Top rated", image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=160" },
  { from: "Chennai", to: "Bengaluru", time: "10:15 AM", arrive: "04:45 PM", price: 520, seats: 2, driver: "Meera Nair", rating: 5.0, trips: 89, car: "Tata Nexon", tag: "Women-only", image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=160" },
  { from: "Chennai", to: "Bengaluru", time: "05:45 PM", arrive: "12:15 AM", price: 390, seats: 1, driver: "Rahul Menon", rating: 4.8, trips: 203, car: "Maruti Baleno", tag: "Best price", image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=160" },
];

const routes = [
  ["Chennai", "Bengaluru", "6h 30m", "₹450", "3 seats"],
  ["Chennai", "Coimbatore", "5h 00m", "₹320", "2 seats"],
  ["Madurai", "Chennai", "7h 00m", "₹380", "4 seats"],
  ["Hyderabad", "Bengaluru", "9h 00m", "₹550", "1 seat"],
];

function Logo() {
  return <span className="logo"><span className="logo-mark">↔</span><span>Ride<span>Share</span></span></span>;
}

function Header({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`site-header ${solid ? "header-solid" : ""}`}>
      <a className="brand-link" href={appHref("/")} aria-label="RideShare home"><Logo /></a>
      <nav className={open ? "nav-open" : ""} aria-label="Main navigation">
        <a href={appHref("/#how-it-works")}>How it works</a>
        <a href={appHref("/#safety")}>Safety</a>
        <a href={appHref("/#routes")}>Routes</a>
        <a href={appHref("/#stories")}>Reviews</a>
        <a className="safe-link" href={appHref("/#women-safety")}>♥ SafeRide</a>
      </nav>
      <div className="header-actions">
        <a className="btn btn-ghost" href={appHref("/find/")}>Find a ride</a>
        <a className="btn btn-primary" href={appHref("/offer/")}>Offer a ride</a>
      </div>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>☰</button>
    </header>
  );
}

function SearchPanel({ compact = false }: { compact?: boolean }) {
  const [from, setFrom] = useState("Chennai");
  const [to, setTo] = useState("Bengaluru");
  const submit = (e: FormEvent) => { e.preventDefault(); window.location.href = appHref(`/find/?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`); };
  return (
    <form className={`search-panel ${compact ? "search-compact" : ""}`} onSubmit={submit}>
      <label><span>From</span><span className="input-row"><b className="dot dot-blue" /> <input value={from} onChange={e => setFrom(e.target.value)} aria-label="Leaving from" /></span></label>
      <button type="button" className="swap" aria-label="Swap locations" onClick={() => { setFrom(to); setTo(from); }}>⇄</button>
      <label><span>To</span><span className="input-row"><b className="dot dot-green" /> <input value={to} onChange={e => setTo(e.target.value)} aria-label="Going to" /></span></label>
      <label><span>Date</span><span className="input-row calendar">▣ <input type="date" defaultValue="2026-07-18" aria-label="Travel date" /></span></label>
      <label><span>Passengers</span><span className="input-row">♙ <select aria-label="Passengers" defaultValue="1"><option value="1">1 passenger</option><option value="2">2 passengers</option><option value="3">3 passengers</option></select></span></label>
      <button className="btn btn-primary search-btn" type="submit">Search rides <span>→</span></button>
    </form>
  );
}

function BookingModal({ ride, close }: { ride: typeof rides[number] | null; close: () => void }) {
  if (!ride) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={e => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close booking">×</button>
        <span className="eyebrow">Almost there</span>
        <h2 id="booking-title">Confirm your seat</h2>
        <div className="modal-route"><b>{ride.from}</b><span><i /> <i /> <i /></span><b>{ride.to}</b></div>
        <div className="modal-driver"><img src={ride.image} alt="" /><span><small>Your driver</small><b>{ride.driver}</b></span><em>★ {ride.rating}</em></div>
        <div className="fare-row"><span>Seat fare</span><b>₹{ride.price}</b></div>
        <div className="fare-row"><span>Platform fee</span><b>₹29</b></div>
        <div className="fare-total"><span>Total</span><b>₹{ride.price + 29}</b></div>
        <button className="btn btn-primary btn-full" onClick={() => { close(); alert("Seat reserved! Your demo booking is confirmed."); }}>Confirm & pay securely</button>
        <p className="secure-note">🔒 Secure payment · Free cancellation up to 2 hours before pickup</p>
      </section>
    </div>
  );
}

function HomeView() {
  const [ride, setRide] = useState<typeof rides[number] | null>(null);
  return <>
    <div className="hero-shell">
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <div className="trust-pill"><span>★</span> Trusted by 50,000+ travelers</div>
            <h1>Share rides.<br /><span>Save more.</span><br />Travel together.</h1>
            <p>Find affordable intercity rides or offer your empty seats to fellow travelers. Better journeys begin together.</p>
            <div className="hero-actions"><a className="btn btn-primary btn-large" href={appHref("/find/")}>Find a ride <span>→</span></a><a className="btn btn-light btn-large" href={appHref("/offer/")}>Offer a ride</a></div>
            <div className="hero-stats"><div><b>50K+</b><span>happy travelers</span></div><div><b>200+</b><span>active routes</span></div><div><b>40%</b><span>less emissions</span></div></div>
          </div>
          <div className="hero-visual">
            <div className="float-badge save-badge">↓ Save 60%</div>
            <div className="ride-preview">
              <img className="preview-car" src="https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Red car ready for an intercity ride" />
              <div className="preview-top"><span><small>Next available ride</small><b>Chennai <i>→</i> Bengaluru</b></span><span><small>From</small><strong>₹450</strong></span></div>
              <div className="preview-driver"><img src={rides[0].image} alt="Arjun Kumar" /><span><b>Arjun K.</b><small>★★★★★ <em>4.9</em></small></span><mark>3 seats left</mark></div>
              <button className="btn btn-primary btn-full" onClick={() => setRide(rides[0])}>Book seat</button>
            </div>
            <div className="float-badge verified-badge">● Verified driver</div>
          </div>
          <div className="hero-search"><SearchPanel /></div>
        </section>

        <section className="section why-section" id="why-us">
          <div className="section-heading"><span className="eyebrow">Why RideShare</span><h2>Designed for better journeys</h2><p>Everything you need to travel with confidence, spend less and leave a lighter footprint.</p></div>
          <div className="feature-grid">
            {[['₹','Save on every trip','Share travel costs and reduce your expenses by up to 60%.'],['✓','Verified community','Every profile is ID-verified and reviewed for peace of mind.'],['↗','Flexible routes','Choose convenient pickup and drop-off points on your way.'],['♧','Go greener','Fewer cars on the road means lower emissions for everyone.']].map((f,i)=><article className="feature-card" key={f[1]}><div className={`feature-icon icon-${i}`}>{f[0]}</div><h3>{f[1]}</h3><p>{f[2]}</p><a href={appHref("/find/")} aria-label={`Learn more about ${f[1]}`}>Learn more →</a></article>)}
          </div>
        </section>

        <section className="section dark-section" id="how-it-works">
          <div className="section-heading light"><span className="eyebrow">Simple process</span><h2>Three steps. One smooth ride.</h2><p>From search to arrival, we make every part of sharing a ride feel effortless.</p></div>
          <div className="steps">
            {[['01','Search','Choose your route, date and budget in seconds.'],['02','Book','Review your driver and reserve a seat securely.'],['03','Travel','Meet at the pickup point and enjoy the journey.']].map((s,i)=><article key={s[0]}><div className="step-number">{s[0]}</div><div className="step-icon">{['⌕','✓','↗'][i]}</div><h3>{s[1]}</h3><p>{s[2]}</p>{i<2&&<span className="step-line" />}</article>)}
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="safety-image"><img src="https://images.pexels.com/photos/3808057/pexels-photo-3808057.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Friends enjoying a safe car journey" /><div className="safety-score"><b>4.9/5</b><span>average safety rating</span></div></div>
          <div className="safety-copy"><span className="eyebrow">Your safety first</span><h2>Travel with confidence</h2><p>Safety is not an add-on. It is built into every profile, payment and trip from the moment you search.</p>
            <div className="safety-list">{[['✓','Verified profiles','Identity and onboarding checks for every driver and passenger.'],['★','Ratings & reviews','Transparent trip history helps you choose with confidence.'],['⌁','Live trip tracking','Share your route in real time with people you trust.'],['◉','24/7 support','A responsive safety team is always one tap away.']].map(x=><div key={x[1]}><span>{x[0]}</span><p><b>{x[1]}</b><small>{x[2]}</small></p></div>)}</div>
          </div>
        </section>

        <section className="section women-section" id="women-safety">
          <div className="women-copy"><span className="eyebrow pink">Women’s safety first</span><h2>Rides made safe<br />for women.</h2><p>SafeRide connects women passengers exclusively with verified women drivers, with privacy and emergency tools built in.</p>
            <div className="women-features"><div><b>♀</b><span><strong>Women drivers only</strong><small>Verified female drivers, every ride.</small></span></div><div><b>◉</b><span><strong>One-tap SOS</strong><small>Instant help from contacts and our team.</small></span></div><div><b>⌁</b><span><strong>Live tracking</strong><small>Keep trusted contacts updated in real time.</small></span></div><div><b>◌</b><span><strong>Masked numbers</strong><small>Your personal contact stays private.</small></span></div></div>
            <a className="btn btn-pink btn-large" href={appHref("/find/?women=true")}>Book a SafeRide <span>→</span></a>
          </div>
          <div className="women-visual"><div className="pink-orb" /><img src="https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Women traveling safely together" /><div className="safe-mode"><span>SafeRide mode</span><b>ON <i /></b></div><blockquote>“Live tracking gives my family peace of mind on every late shift.”<footer>— Ananya R., Doctor</footer></blockquote></div>
        </section>

        <section className="section routes-section" id="routes">
          <div className="section-heading"><span className="eyebrow">Most traveled</span><h2>Popular routes</h2><p>Thousands of verified shared rides connect these cities every week.</p></div>
          <div className="route-grid">{routes.map((r,i)=><a href={appHref("/find/")} className="route-card" key={r[0]+r[1]}>{i===0&&<mark>Popular</mark>}<div><span><b>{r[0]}</b><small>Pickup</small></span><i>→</i><span><b>{r[1]}</b><small>Destination</small></span></div><footer><span>◷ {r[2]}</span><span>♙ {r[4]}</span><strong>{r[3]}</strong></footer></a>)}</div>
          <a className="text-link" href={appHref("/find/")}>View all routes →</a>
        </section>

        <section className="section stories-section" id="stories">
          <div className="section-heading"><span className="eyebrow">Traveler stories</span><h2>Loved across South India</h2><p>Real experiences from people who choose to travel smarter.</p></div>
          <div className="story-grid">{[
            ['“Easy, affordable and genuinely safe. The thoughtful details make every booking feel effortless.”','Priya S.','Software engineer, Bengaluru','https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=160'],
            ['“I use RideShare every weekend and saved more than ₹8,000 last month alone.”','Rahul M.','Marketing lead, Chennai','https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=160'],
            ['“The best part is the community. I have met wonderful people on my journeys.”','Divya K.','Student, Coimbatore','https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=160']
          ].map(s=><article key={s[1]}><div className="stars">★★★★★</div><blockquote>{s[0]}</blockquote><footer><img src={s[3]} alt={s[1]} /><span><b>{s[1]}</b><small>{s[2]}</small></span></footer></article>)}</div>
        </section>

        <section className="cta-section"><span className="eyebrow">Ready to start?</span><h2>Your next journey<br />is better shared.</h2><p>Join 50,000+ travelers saving money and making every trip count.</p><div><a className="btn btn-primary btn-large" href={appHref("/find/")}>Find a ride <span>→</span></a><a className="btn btn-light btn-large" href={appHref("/offer/")}>Offer a ride</a></div><footer><span>✓ Verified profiles</span><span>✓ Secure payments</span><span>✓ No hidden fees</span></footer></section>
      </main>
      <Footer />
    </div>
    <BookingModal ride={ride} close={() => setRide(null)} />
  </>;
}

function FindView() {
  const [ride, setRide] = useState<typeof rides[number] | null>(null);
  const [womenOnly, setWomenOnly] = useState(false);
  const visible = useMemo(() => womenOnly ? rides.filter(r => r.tag === "Women-only") : rides, [womenOnly]);
  return <div className="app-page"><Header solid /><main className="find-page"><div className="page-intro"><span className="eyebrow">Find your perfect ride</span><h1>Chennai <span>→</span> Bengaluru</h1><p>Saturday, 18 July · 1 passenger</p></div><SearchPanel compact />
    <div className="results-layout"><aside className="filters"><h3>Filters <button type="button">Reset</button></h3><label className="switch-line"><span><b>♥ Women-only</b><small>Show SafeRide options</small></span><input type="checkbox" checked={womenOnly} onChange={e=>setWomenOnly(e.target.checked)} /></label><div className="filter-group"><b>Departure time</b><label><input type="checkbox" /> Before 8:00 AM</label><label><input type="checkbox" /> 8:00 AM – 4:00 PM</label><label><input type="checkbox" /> After 4:00 PM</label></div><div className="filter-group"><b>Preferences</b><label><input type="checkbox" /> Instant booking</label><label><input type="checkbox" /> Top-rated drivers</label><label><input type="checkbox" /> Max 2 in back seat</label></div><div className="carbon-card"><span>♧</span><b>Travel lighter</b><p>This route saves about 38 kg of CO₂ per passenger.</p></div></aside>
      <section className="results"><header><div><b>{visible.length} rides available</b><span>Sorted by best match</span></div><select aria-label="Sort rides"><option>Best match</option><option>Lowest price</option><option>Earliest departure</option></select></header>{visible.map((r,i)=><article className="result-card" key={r.driver}><div className="result-time"><b>{r.time}</b><span><i /><i /></span><b>{r.arrive}</b><small>{r.from}</small><em>6h 30m · Direct</em><small>{r.to}</small></div><div className="result-main"><div className="driver-info"><img src={r.image} alt={r.driver} /><span><b>{r.driver} <i>✓</i></b><small>★ {r.rating} · {r.trips} trips</small><small>{r.car} · White</small></span></div><div className="ride-chips"><mark className={r.tag==='Women-only'?'pink-chip':''}>{r.tag}</mark><span>♙ {r.seats} seats left</span><span>⚡ Instant booking</span></div></div><div className="result-price"><small>per seat</small><b>₹{r.price}</b><span>Zero hidden fees</span><button className="btn btn-primary" onClick={()=>setRide(r)}>Choose ride</button></div></article>)}
      </section></div></main><Footer compact /><BookingModal ride={ride} close={()=>setRide(null)} /></div>;
}

function OfferView() {
  const [step, setStep] = useState(1);
  const next = (e: FormEvent) => { e.preventDefault(); setStep(Math.min(3, step + 1)); };
  return <div className="app-page"><Header solid /><main className="offer-page"><div className="offer-aside"><span className="eyebrow">Drive together</span><h1>Your route can<br /><span>pay for itself.</span></h1><p>Share empty seats, meet verified travelers and reduce the cost of every journey.</p><div className="offer-benefits"><div><b>₹</b><span><strong>Earn up to ₹1,500</strong><small>on popular intercity routes</small></span></div><div><b>✓</b><span><strong>You stay in control</strong><small>choose passengers and preferences</small></span></div><div><b>♧</b><span><strong>Make a greener trip</strong><small>reduce emissions by filling seats</small></span></div></div><div className="driver-quote"><div className="stars">★★★★★</div><p>“I cover my fuel costs and have met some brilliant people along the way.”</p><span>— Karthik, 86 rides</span></div></div>
    <section className="offer-form-card"><div className="form-progress"><span className={step>=1?'active':''}>1 <small>Route</small></span><i className={step>=2?'active':''}/><span className={step>=2?'active':''}>2 <small>Schedule</small></span><i className={step>=3?'active':''}/><span className={step>=3?'active':''}>3 <small>Details</small></span></div>
      {step===1&&<form onSubmit={next}><span className="eyebrow">Step 1 of 3</span><h2>Where are you driving?</h2><p>Tell passengers where your journey begins and ends.</p><label>Leaving from<input required placeholder="Enter city or pickup area" defaultValue="Chennai" /></label><button type="button" className="swap-form">⇅</button><label>Going to<input required placeholder="Enter destination" defaultValue="Bengaluru" /></label><button className="btn btn-primary btn-full btn-large">Continue <span>→</span></button></form>}
      {step===2&&<form onSubmit={next}><span className="eyebrow">Step 2 of 3</span><h2>When are you leaving?</h2><p>Set a schedule that works for you.</p><div className="form-two"><label>Date<input required type="date" defaultValue="2026-07-18" /></label><label>Departure time<input required type="time" defaultValue="07:30" /></label></div><label>Available seats<select defaultValue="3"><option value="1">1 seat</option><option value="2">2 seats</option><option value="3">3 seats</option><option value="4">4 seats</option></select></label><div className="form-nav"><button type="button" className="btn btn-ghost-dark" onClick={()=>setStep(1)}>Back</button><button className="btn btn-primary">Continue →</button></div></form>}
      {step===3&&<form onSubmit={e=>{e.preventDefault(); alert('Your ride is live! This is a showcase demo.'); setStep(1);}}><span className="eyebrow">Step 3 of 3</span><h2>Set your ride details</h2><p>A fair price gets your seats filled faster.</p><div className="price-input"><span>₹</span><input aria-label="Price per seat" type="number" defaultValue="450"/><small>per passenger</small></div><label>Vehicle<select defaultValue="creta"><option value="creta">Hyundai Creta · White</option><option value="nexon">Tata Nexon · Blue</option></select></label><label className="check-line"><input type="checkbox" defaultChecked /> Allow instant booking</label><div className="form-nav"><button type="button" className="btn btn-ghost-dark" onClick={()=>setStep(2)}>Back</button><button className="btn btn-primary">Publish ride →</button></div></form>}
    </section></main><Footer compact /></div>;
}

function Footer({ compact = false }: { compact?: boolean }) {
  return <footer className={`footer ${compact ? "footer-compact" : ""}`}><div className="footer-main"><div className="footer-brand"><Logo /><p>Making travel more affordable, safe and sustainable — one shared journey at a time.</p><div className="socials"><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Twitter">x</a></div></div><div><h4>Explore</h4><a href={appHref("/find/")}>Find a ride</a><a href={appHref("/offer/")}>Offer a ride</a><a href={appHref("/#how-it-works")}>How it works</a></div><div><h4>Trust</h4><a href={appHref("/#safety")}>Safety</a><a href={appHref("/#women-safety")}>SafeRide</a><a href="#">Community standards</a></div><div><h4>Support</h4><a href="#">Help center</a><a href="#">Contact us</a><a href="#">Terms & privacy</a></div></div><div className="footer-bottom"><span>© 2026 RideShare. Crafted for South India.</span><span>English · ₹ INR</span></div></footer>;
}

export default function RideShareApp({ view }: { view: View }) {
  if (view === "find") return <FindView />;
  if (view === "offer") return <OfferView />;
  return <HomeView />;
}
