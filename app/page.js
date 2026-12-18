"use client";

import { useState } from "react";

const products = [
  { name: "Obsidian Lounge", type: "Signature Sofa", image: "/images/WhatsApp Image 2026-12-17 at 23.01.46.jpeg" },
  { name: "Cloudline Sectional", type: "Living Collection", image: "/images/WhatsApp Image 2026-12-17 at 23.01.49 (1).jpeg" },
  { name: "Sienna Corner", type: "Made to Measure", image: "/images/WhatsApp Image 2026-12-17 at 23.01.51 (1).jpeg" },
  { name: "Gallery Living", type: "Complete Interior", image: "/images/WhatsApp Image 2026-12-17 at 23.01.49.jpeg" },
  { name: "Tailored Drapery", type: "Window Styling", image: "/images/WhatsApp Image 2026-12-17 at 23.01.50.jpeg" },
  { name: "Form & Comfort", type: "Modular Seating", image: "/images/WhatsApp Image 2026-12-17 at 23.01.52 (1).jpeg" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const submitOrder = (event) => {
    event.preventDefault();
    setNotice("Thank you — our design team will be in touch shortly.");
    event.currentTarget.reset();
  };

  return (
    <main>
      <nav className="navbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Omkar Furnishing home">OMKAR FURNISHING<span>®</span></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><i></i><i></i></button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("products")}>Products</button>
          <button onClick={() => scrollTo("order")}>Order Now</button>
          <button onClick={() => scrollTo("contact")}>Contact Us</button>
        </div>
        <button className="nav-cta" onClick={() => scrollTo("order")}>Start a project <span>↗</span></button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy reveal">
          <p className="eyebrow">The art of everyday living</p>
          <h1>Spaces that<br /><em>feel like you.</em></h1>
          <p className="hero-intro">Thoughtfully designed furniture, curtains, and interiors created to make every corner feel considered.</p>
          <div className="hero-actions"><button className="primary" onClick={() => scrollTo("products")}>Explore collection <span>↓</span></button><button className="text-button" onClick={() => scrollTo("order")}>Plan your space <span>→</span></button></div>
        </div>
        <div className="hero-visual">
          <div className="sun-disc"></div><div className="frame"></div>
          <img src="/images/WhatsApp Image 2026-12-17 at 23.01.48.jpeg" alt="Contemporary Omkar living room" />
          <div className="hero-note"><span>01</span><p>Designed for<br />unhurried living</p></div>
        </div>
        <div className="scroll-mark">SCROLL TO DISCOVER <span>↓</span></div>
      </section>

      <section className="statement">
        <p className="eyebrow">A home, thoughtfully composed</p>
        <h2>From a single statement piece to a complete room, we make spaces worth coming home to.</h2>
        <div className="stats"><div><strong>10+</strong><span>Years crafting comfort</span></div><div><strong>1200+</strong><span>Spaces brought to life</span></div><div><strong>01</strong><span>Personal design journey</span></div></div>
      </section>

      <section className="collection" id="products">
        <div className="section-heading"><div><p className="eyebrow">The collection</p><h2>Made to live with.</h2></div><p>Discover furniture and finishing touches with lasting character, chosen to work beautifully together.</p></div>
        <div className="product-grid">{products.map((product, index) => <article className={`product-card card-${index + 1}`} key={product.name}><div className="image-wrap"><img src={product.image} alt={product.name} /><button aria-label={`View ${product.name}`} onClick={() => scrollTo("order")}>↗</button></div><div className="product-info"><p>{product.type}</p><h3>{product.name}</h3></div></article>)}</div>
      </section>

      <section className="process"><div className="process-image"><img src="/images/WhatsApp Image 2026-12-17 at 23.01.50 (2).jpeg" alt="Omkar artisan upholstery details" /></div><div className="process-copy"><p className="eyebrow">The Omkar approach</p><h2>More than furniture.<br /><em>A feeling, built in.</em></h2><p>Every project starts with your life: the light in your room, the way you gather, the moments you want to make space for. Then we shape the details around it.</p><div className="steps"><span>01 <b>Discover</b></span><span>02 <b>Design</b></span><span>03 <b>Settle in</b></span></div></div></section>

      <section className="order" id="order"><div className="order-lead"><p className="eyebrow">Make it yours</p><h2>Let&apos;s create<br />your <em>favourite</em><br />room.</h2><p>Tell us a little about your space. We&apos;ll bring the ideas.</p></div><form onSubmit={submitOrder}><label>Your name<input required placeholder="e.g. Aarav Mehta" /></label><label>Phone number<input required type="tel" placeholder="Your best contact number" /></label><label>What are you looking for?<select defaultValue=""><option value="" disabled>Select a category</option><option>Sofa & seating</option><option>Curtains & blinds</option><option>Complete interiors</option><option>Something else</option></select></label><button className="primary" type="submit">Send enquiry <span>→</span></button>{notice && <p className="form-notice">{notice}</p>}</form></section>

      <footer id="contact"><div className="footer-top"><div><button className="brand" onClick={() => scrollTo("home")}>OMKAR FURNISHING<span>®</span></button><p>Furniture and interiors<br />for a life well lived.</p></div><div><p className="footer-label">Visit / speak with us</p><p className="owner-name">Basavraj Karmadi</p><a href="tel:+919008829668">+91 90088 29668</a><address>Pratik Building, Haliyal Naka,<br />near TV Tower, Narayanpura,<br />Dharwad, Karnataka 580008</address></div></div><div className="footer-bottom"><span>Copyright © Made by Prateek Rasalkar.</span><button onClick={() => scrollTo("home")}>Back to top ↑</button></div></footer>
    </main>
  );
}
