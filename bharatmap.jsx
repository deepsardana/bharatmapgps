import { useState, useEffect } from "react";

// ── CHANGE YOUR PHONE NUMBER HERE (once, applies everywhere) ──────────────────
const PHONE = "919876543210"; // Format: 91 + 10-digit number, no spaces/dashes
const PHONE_DISPLAY = "+91 98765 43210";
const EMAIL = "info@bharatmap.in";
const WA_MESSAGE = encodeURIComponent("Hi BharatMap, I'm interested in a GPS tracker. Please share details.");
const WA_LINK = `https://wa.me/${PHONE}?text=${WA_MESSAGE}`;
const CALL_LINK = `tel:+${PHONE}`;
const MAIL_LINK = `mailto:${EMAIL}`;
// ─────────────────────────────────────────────────────────────────────────────

const CSS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');

    :root {
      --saffron: #FF6B00;
      --saffron-light: #fff3e8;
      --saffron-dark: #d45700;
      --green: #138808;
      --green-light: #e8f5e9;
      --blue: #1a56db;
      --blue-light: #e8f0ff;
      --navy: #0d1b2a;
      --bg: #f7f8fc;
      --bg2: #ffffff;
      --surface: #ffffff;
      --surface2: #f2f4f9;
      --border: rgba(0,0,0,0.08);
      --text: #0d1b2a;
      --text2: #4a5568;
      --text3: #9aa5b4;
      --red: #e53e3e;
      --red-light: #fff5f5;
      --amber: #d97706;
      --amber-light: #fffbeb;
      --shadow-sm: 0 1px 4px rgba(0,0,0,0.06);
      --shadow: 0 4px 20px rgba(0,0,0,0.08);
      --shadow-lg: 0 16px 48px rgba(0,0,0,0.12);
      --r: 12px;
      --r-sm: 8px;
      --r-lg: 20px;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    a { color: inherit; text-decoration: none; }
    img { max-width: 100%; }

    .topbar {
      background: var(--navy);
      color: #fff;
      padding: 7px 0;
      font-size: 12px;
    }
    .topbar-inner {
      max-width: 1200px; margin: 0 auto; padding: 0 24px;
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;
    }
    .topbar-left { display: flex; gap: 20px; }
    .topbar-item { display: flex; gap: 5px; align-items: center; color: rgba(255,255,255,0.8); }
    .topbar-item span:first-child { font-size: 14px; }
    .topbar-item a { color: rgba(255,255,255,0.8); transition: color 0.15s; }
    .topbar-item a:hover { color: #fff; }
    .topbar-right { display: flex; gap: 12px; align-items: center; }
    .stars-row { color: #f59e0b; font-size: 13px; }
    .review-count { color: rgba(255,255,255,0.6); font-size: 11px; }

    .nav {
      position: sticky; top: 0; z-index: 100;
      background: var(--bg2);
      border-bottom: 1px solid var(--border);
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    }
    .nav-inner {
      max-width: 1200px; margin: 0 auto; padding: 0 24px;
      height: 66px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-emblem {
      width: 42px; height: 42px; border-radius: 10px;
      background: linear-gradient(135deg, var(--saffron) 0%, var(--saffron-dark) 100%);
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; box-shadow: 0 4px 12px rgba(255,107,0,0.3);
    }
    .logo-text { display: flex; flex-direction: column; line-height: 1.1; }
    .logo-name { font-size: 20px; font-weight: 900; letter-spacing: -0.03em; }
    .logo-name .bharat { color: var(--saffron); }
    .logo-name .map { color: var(--navy); }
    .logo-tag { font-size: 10px; color: var(--text3); font-weight: 500; letter-spacing: 0.04em; }
    .nav-links { display: flex; gap: 2px; }
    .nav-links a {
      padding: 7px 14px; border-radius: var(--r-sm);
      font-size: 14px; font-weight: 600; color: var(--text2);
      transition: all 0.15s;
    }
    .nav-links a:hover { background: var(--surface2); color: var(--text); }
    .nav-right { display: flex; gap: 10px; align-items: center; }
    .btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 9px 20px; border-radius: var(--r-sm);
      font-size: 14px; font-weight: 700; cursor: pointer;
      transition: all 0.15s; border: none; font-family: inherit;
    }
    .btn-primary { background: var(--saffron); color: #fff; }
    .btn-primary:hover { background: var(--saffron-dark); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(255,107,0,0.4); }
    .btn-outline { background: transparent; color: var(--saffron); border: 2px solid var(--saffron); }
    .btn-outline:hover { background: var(--saffron-light); }
    .btn-navy { background: var(--navy); color: #fff; }
    .btn-navy:hover { background: #1a2e42; transform: translateY(-1px); }
    .btn-lg { padding: 13px 28px; font-size: 15px; border-radius: var(--r); }
    .btn-green { background: var(--green); color: #fff; }
    .btn-green:hover { background: #0d6b06; transform: translateY(-1px); box-shadow: 0 4px 14px rgba(19,136,8,0.35); }

    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .section { padding: 80px 0; }
    .section-bg { background: var(--bg2); }
    .section-alt { background: var(--bg); }
    .section-dark { background: var(--navy); color: #fff; }
    .chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 12px; border-radius: 100px;
      font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      margin-bottom: 14px;
    }
    .chip-saffron { background: var(--saffron-light); color: var(--saffron); }
    .chip-green { background: var(--green-light); color: var(--green); }
    .chip-blue { background: var(--blue-light); color: var(--blue); }
    .chip-white { background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.9); }
    .section-title { font-size: clamp(26px, 4vw, 40px); font-weight: 900; letter-spacing: -0.03em; line-height: 1.15; margin-bottom: 14px; }
    .section-sub { font-size: 16px; color: var(--text2); max-width: 560px; line-height: 1.75; }
    .sh { margin-bottom: 48px; }
    .sh.center { text-align: center; }
    .sh.center .section-sub { margin: 0 auto; }

    .tricolor-bar {
      height: 4px;
      background: linear-gradient(90deg, var(--saffron) 33.3%, #ffffff 33.3%, #ffffff 66.6%, var(--green) 66.6%);
    }

    .hero {
      background: linear-gradient(135deg, #0d1b2a 0%, #162436 50%, #0d2a1a 100%);
      padding: 80px 0 72px; position: relative; overflow: hidden;
    }
    .hero::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 80% 50%, rgba(255,107,0,0.08) 0%, transparent 60%),
                  radial-gradient(ellipse at 20% 80%, rgba(19,136,8,0.06) 0%, transparent 50%);
      pointer-events: none;
    }
    .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; position: relative; }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 7px;
      background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
      color: rgba(255,255,255,0.85); padding: 5px 14px;
      border-radius: 100px; font-size: 12px; font-weight: 600; margin-bottom: 22px;
    }
    .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; animation: pulsedot 1.8s infinite; }
    @keyframes pulsedot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }
    .hero-title {
      font-size: clamp(30px, 4.5vw, 52px); font-weight: 900;
      letter-spacing: -0.03em; line-height: 1.1; color: #fff; margin-bottom: 20px;
    }
    .hero-title .hl { color: var(--saffron); }
    .hero-title .hl2 { color: #4ade80; }
    .hero-sub { font-size: 16px; color: rgba(255,255,255,0.65); margin-bottom: 32px; line-height: 1.75; max-width: 480px; }
    .hero-cta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 40px; }
    .hero-trust {
      display: flex; gap: 24px; padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
    }
    .trust-val { font-size: 22px; font-weight: 900; color: #fff; }
    .trust-lbl { font-size: 11px; color: rgba(255,255,255,0.45); margin-top: 2px; }

    .map-card {
      border-radius: var(--r-lg); overflow: hidden;
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 24px 60px rgba(0,0,0,0.5);
      background: #1a2e42;
    }
    .map-topbar {
      background: #162030; padding: 10px 16px;
      display: flex; align-items: center; justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .map-dots { display: flex; gap: 6px; }
    .map-dot { width: 9px; height: 9px; border-radius: 50%; }
    .mini-stats {
      display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0;
      border-top: 1px solid rgba(255,255,255,0.07);
    }
    .ms { padding: 10px 14px; border-right: 1px solid rgba(255,255,255,0.07); }
    .ms:last-child { border-right: none; }
    .ms-label { font-size: 10px; color: rgba(255,255,255,0.4); }
    .ms-val { font-size: 16px; font-weight: 800; color: #fff; margin-top: 2px; }
    .alert-strip {
      background: rgba(239,68,68,0.1); border-top: 1px solid rgba(239,68,68,0.2);
      padding: 8px 14px; display: flex; align-items: center; gap: 8px;
      font-size: 11px; color: #fca5a5;
    }

    .ticker {
      background: var(--saffron); overflow: hidden;
      padding: 10px 0; white-space: nowrap;
    }
    .ticker-inner {
      display: inline-flex; gap: 48px;
      animation: tickerMove 28s linear infinite;
    }
    @keyframes tickerMove { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    .ticker-item { font-size: 13px; font-weight: 700; color: #fff; display: inline-flex; align-items: center; gap: 8px; }
    .ticker-sep { color: rgba(255,255,255,0.4); }

    .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .product-card {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: var(--r-lg); overflow: hidden;
      transition: all 0.25s; cursor: pointer;
    }
    .product-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); border-color: var(--saffron); }
    .product-img {
      height: 180px; display: flex; align-items: center; justify-content: center;
      font-size: 64px; position: relative;
    }
    .product-badge {
      position: absolute; top: 12px; right: 12px;
      background: var(--saffron); color: #fff;
      font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 100px;
    }
    .product-body { padding: 20px; }
    .product-name { font-size: 16px; font-weight: 800; margin-bottom: 5px; }
    .product-desc { font-size: 13px; color: var(--text2); margin-bottom: 14px; line-height: 1.6; }
    .product-specs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
    .spec-tag {
      background: var(--surface2); border: 1px solid var(--border);
      padding: 3px 9px; border-radius: 100px; font-size: 11px; font-weight: 600; color: var(--text2);
    }
    .product-price { font-size: 22px; font-weight: 900; color: var(--saffron); }
    .product-price .tax { font-size: 11px; color: var(--text3); font-weight: 500; }

    .why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
    .why-card {
      display: flex; gap: 16px; align-items: flex-start;
      padding: 18px 0; border-bottom: 1px solid var(--border);
    }
    .why-card:last-child { border-bottom: none; }
    .why-icon {
      width: 46px; height: 46px; border-radius: var(--r-sm); flex-shrink: 0;
      display: flex; align-items: center; justify-content: center; font-size: 22px;
    }
    .why-title { font-size: 15px; font-weight: 800; margin-bottom: 4px; }
    .why-desc { font-size: 13px; color: var(--text2); line-height: 1.65; }

    .gurugram-card {
      border-radius: var(--r-lg); overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: var(--shadow-lg);
    }

    .services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .service-card {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: var(--r); padding: 24px 20px;
      text-align: center; transition: all 0.2s;
    }
    .service-card:hover { border-color: var(--saffron); box-shadow: var(--shadow); transform: translateY(-3px); }
    .service-icon { font-size: 36px; margin-bottom: 12px; }
    .service-title { font-size: 14px; font-weight: 800; margin-bottom: 7px; }
    .service-desc { font-size: 12px; color: var(--text2); line-height: 1.65; }

    .brands-row { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
    .brand-pill {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: var(--r-sm); padding: 10px 22px;
      font-size: 13px; font-weight: 800; color: var(--text2);
      transition: all 0.2s;
    }
    .brand-pill:hover { border-color: var(--saffron); color: var(--saffron); background: var(--saffron-light); }

    .coverage-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
    .coverage-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .coverage-list li {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: var(--text2); font-weight: 500;
    }
    .cov-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); flex-shrink: 0; }

    .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .review-card {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: var(--r); padding: 22px;
      box-shadow: var(--shadow-sm);
    }
    .rstar { color: #f59e0b; font-size: 14px; margin-bottom: 10px; }
    .rtext { font-size: 13px; color: var(--text2); line-height: 1.7; margin-bottom: 14px; font-style: italic; }
    .rauthor { display: flex; align-items: center; gap: 10px; }
    .ravatar {
      width: 36px; height: 36px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 14px; color: #fff;
    }
    .rname { font-size: 13px; font-weight: 800; }
    .rrole { font-size: 11px; color: var(--text3); }
    .google-badge {
      display: flex; align-items: center; gap: 8px;
      background: var(--surface2); border: 1px solid var(--border);
      border-radius: var(--r); padding: 14px 20px;
      margin-top: 24px;
    }
    .google-g { font-size: 24px; font-weight: 900; }
    .google-score { font-size: 22px; font-weight: 900; color: var(--text); }
    .google-label { font-size: 12px; color: var(--text3); }

    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
    .contact-item { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 22px; }
    .contact-icon-box {
      width: 46px; height: 46px; border-radius: var(--r-sm); flex-shrink: 0;
      display: flex; align-items: center; justify-content: center; font-size: 20px;
    }
    .contact-label { font-size: 11px; color: var(--text3); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 4px; }
    .contact-val { font-size: 15px; font-weight: 700; color: var(--text); }
    .contact-sub { font-size: 13px; color: var(--text2); margin-top: 2px; }
    .hours-table { width: 100%; font-size: 13px; border-collapse: collapse; }
    .hours-table td { padding: 8px 0; border-bottom: 1px solid var(--border); color: var(--text2); }
    .hours-table td:last-child { text-align: right; font-weight: 700; color: var(--text); }
    .hours-table tr:last-child td { border-bottom: none; }
    .map-embed {
      border-radius: var(--r-lg); overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
    }
    .cta-banner {
      background: linear-gradient(135deg, var(--saffron) 0%, var(--saffron-dark) 100%);
      border-radius: var(--r-lg); padding: 40px 48px;
      display: flex; align-items: center; justify-content: space-between;
      gap: 24px; flex-wrap: wrap;
    }

    .footer { background: var(--navy); color: rgba(255,255,255,0.8); padding: 56px 0 28px; }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
    .footer-desc { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.75; margin: 12px 0 20px; }
    .footer-col-title { font-size: 11px; font-weight: 800; letter-spacing: 0.07em; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-bottom: 14px; }
    .footer-links { list-style: none; }
    .footer-links li { margin-bottom: 10px; }
    .footer-links a { font-size: 13px; color: rgba(255,255,255,0.55); transition: color 0.15s; }
    .footer-links a:hover { color: var(--saffron); }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 22px; display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.3); flex-wrap: wrap; gap: 10px; }
    
    /* WhatsApp float — clickable anchor tag */
    .whatsapp-float {
      position: fixed; bottom: 24px; right: 24px; z-index: 999;
      width: 54px; height: 54px; border-radius: 50%; background: #25d366;
      display: flex; align-items: center; justify-content: center; font-size: 26px;
      box-shadow: 0 4px 20px rgba(37,211,102,0.5);
      cursor: pointer; animation: floatBounce 3s ease-in-out infinite;
      transition: transform 0.15s;
    }
    .whatsapp-float:hover { transform: scale(1.12) !important; animation: none; }
    @keyframes floatBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

    @media (max-width: 1024px) {
      .products-grid { grid-template-columns: 1fr 1fr; }
      .services-grid { grid-template-columns: 1fr 1fr; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .hero-grid, .why-grid, .coverage-grid, .contact-grid { grid-template-columns: 1fr; }
      .reviews-grid, .products-grid { grid-template-columns: 1fr; }
      .topbar-left { gap: 10px; font-size: 11px; }
      .section { padding: 56px 0; }
      .hero { padding: 48px 0; }
      .cta-banner { padding: 28px 24px; }
      .hero-trust { gap: 16px; }
    }
    @media (max-width: 480px) {
      .services-grid { grid-template-columns: 1fr 1fr; }
      .footer-grid { grid-template-columns: 1fr; }
      .coverage-list { grid-template-columns: 1fr; }
    }

    @keyframes moveGPS { 0%{transform:translate(0,0)} 25%{transform:translate(18px,-8px)} 50%{transform:translate(28px,4px)} 75%{transform:translate(10px,16px)} 100%{transform:translate(0,0)} }
    .gps-moving { animation: moveGPS 5s ease-in-out infinite; }
    @keyframes ringPulse { 0%{r:10;opacity:.8} 100%{r:22;opacity:0} }
    .ring-anim { animation: ringPulse 2s ease-out infinite; }
    @keyframes fadeSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    .fade-in { animation: fadeSlideUp 0.6s ease forwards; }
  `}</style>
);

const GPSMapSVG = () => (
  <svg viewBox="0 0 380 240" style={{width:"100%",height:"100%"}}>
    <rect width="380" height="240" fill="#1a2e42"/>
    <line x1="0" y1="90" x2="380" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
    <line x1="0" y1="160" x2="380" y2="160" stroke="rgba(255,255,255,0.06)" strokeWidth="5"/>
    <line x1="120" y1="0" x2="120" y2="240" stroke="rgba(255,255,255,0.07)" strokeWidth="5"/>
    <line x1="240" y1="0" x2="240" y2="240" stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
    <line x1="320" y1="0" x2="320" y2="240" stroke="rgba(255,255,255,0.05)" strokeWidth="4"/>
    <rect x="5" y="5" width="110" height="79" rx="3" fill="rgba(255,255,255,0.04)"/>
    <rect x="125" y="5" width="110" height="79" rx="3" fill="rgba(255,255,255,0.04)"/>
    <rect x="245" y="5" width="70" height="79" rx="3" fill="rgba(255,255,255,0.03)"/>
    <rect x="325" y="5" width="55" height="79" rx="3" fill="rgba(255,255,255,0.03)"/>
    <rect x="5" y="96" width="110" height="58" rx="3" fill="rgba(255,255,255,0.03)"/>
    <rect x="125" y="96" width="110" height="58" rx="3" fill="rgba(255,255,255,0.04)"/>
    <rect x="245" y="96" width="70" height="58" rx="3" fill="rgba(255,255,255,0.04)"/>
    <text x="8" y="85" fontSize="7" fill="rgba(255,255,255,0.25)" fontFamily="Fira Code">NH-48</text>
    <text x="245" y="85" fontSize="7" fill="rgba(255,255,255,0.25)" fontFamily="Fira Code">Basai Rd</text>
    <text x="125" y="85" fontSize="7" fill="rgba(255,255,255,0.25)" fontFamily="Fira Code">Sector 9B</text>
    <polyline points="60,200 60,90 180,90 240,90 240,50" stroke="#FF6B00" strokeWidth="2.5" fill="none" strokeDasharray="6 3" opacity="0.75"/>
    <circle cx="60" cy="200" r="16" fill="rgba(255,107,0,0.15)"/>
    <circle cx="60" cy="200" r="10" fill="rgba(255,107,0,0.25)"/>
    <circle cx="60" cy="200" r="6" fill="#FF6B00"/>
    <circle cx="60" cy="200" r="2.5" fill="#fff"/>
    <rect x="32" y="183" width="52" height="13" rx="3" fill="#FF6B00"/>
    <text x="58" y="192.5" fontSize="7" fill="#fff" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800">BHARATMAP</text>
    <g className="gps-moving" style={{transformOrigin:"240px 50px"}}>
      <circle cx="240" cy="50" r="14" fill="rgba(34,197,94,0.12)"/>
      <circle className="ring-anim" cx="240" cy="50" fill="none" stroke="rgba(34,197,94,0.4)" strokeWidth="1.5"/>
      <circle cx="240" cy="50" r="6" fill="#22c55e"/>
      <circle cx="240" cy="50" r="2.5" fill="#fff"/>
    </g>
    <rect x="215" y="34" width="54" height="13" rx="3" fill="#22c55e"/>
    <text x="242" y="43.5" fontSize="7" fill="#fff" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="700">HR26-AB1234</text>
    <circle cx="300" cy="130" r="6" fill="#f59e0b"/>
    <circle cx="300" cy="130" r="2.5" fill="#fff"/>
    <rect x="275" y="114" width="52" height="13" rx="3" fill="#f59e0b"/>
    <text x="301" y="123.5" fontSize="7" fill="#fff" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="700">DL01-CX5678</text>
    <circle cx="355" cy="20" r="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
    <text x="355" y="15" fontSize="8" fill="#fff" textAnchor="middle" fontWeight="800">N</text>
    <line x1="355" y1="12" x2="355" y2="10" stroke="#fff" strokeWidth="1.5"/>
  </svg>
);

// ── Topbar — phone & email are clickable links ────────────────────────────────
const Topbar = () => (
  <div className="topbar">
    <div className="topbar-inner">
      <div className="topbar-left">
        <div className="topbar-item">
          <span>📞</span>
          <a href={CALL_LINK}>{PHONE_DISPLAY}</a>
        </div>
        <div className="topbar-item">
          <span>📧</span>
          <a href={MAIL_LINK}>{EMAIL}</a>
        </div>
        <div className="topbar-item"><span>📍</span><span>Basai Enclave, Gurugram, Haryana</span></div>
      </div>
      <div className="topbar-right">
        <div className="stars-row">★★★★★</div>
        <div className="review-count">5.0 · 20 Reviews on Google</div>
      </div>
    </div>
  </div>
);

// ── Navbar — call & WhatsApp as proper anchor tags ────────────────────────────
const Navbar = () => (
  <nav className="nav">
    <div className="tricolor-bar"/>
    <div className="nav-inner">
      <div className="logo">
        <div className="logo-emblem">📡</div>
        <div className="logo-text">
          <div className="logo-name"><span className="bharat">Bharat</span><span className="map">Map</span></div>
          <div className="logo-tag">GPS Supplier · Gurugram</div>
        </div>
      </div>
      <div className="nav-links">
        {[["Products","products"],["Services","services"],["Why Us","why-us"],["Coverage","coverage"],["Reviews","reviews"],["Contact","contact"]].map(([label,id])=>(
          <a key={id} href={`#${id}`} onClick={e=>{e.preventDefault();document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}}>{label}</a>
        ))}
      </div>
      <div className="nav-right">
        {/* href="tel:..." opens phone dialer on mobile */}
        <a href={CALL_LINK} className="btn btn-outline">📞 Call Now</a>
        {/* href="https://wa.me/..." opens WhatsApp app on mobile, WhatsApp Web on desktop */}
        <a href={WA_LINK} className="btn btn-green" target="_blank" rel="noreferrer">💬 WhatsApp</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-grid">
        <div className="fade-in">
          <div className="hero-badge"><div className="live-dot"/>Gurugram's Trusted GPS Supplier Since 2018</div>
          <h1 className="hero-title">
            India's <span className="hl">Smartest</span><br/>GPS Tracking<br/>Devices & <span className="hl2">Solutions</span>
          </h1>
          <p className="hero-sub">
            Authorized supplier, installer & service provider for GPS tracking devices in Gurugram, Delhi NCR & Haryana. Cars, bikes, trucks, buses — we track them all.
          </p>
          <div className="hero-cta">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}
            >🛒 Buy GPS Device</button>
            <button
              className="btn btn-lg"
              style={{background:"rgba(255,255,255,0.1)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)"}}
              onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}
            >📍 Visit Our Store</button>
          </div>
          <div className="hero-trust">
            {[["50K+","Devices Sold"],["5.0★","Google Rating"],["6+","Years Experience"],["24/7","Support"]].map(([v,l])=>(
              <div className="trust-item" key={l}>
                <div className="trust-val">{v}</div>
                <div className="trust-lbl">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="map-card">
            <div className="map-topbar">
              <div className="map-dots">
                <div className="map-dot" style={{background:"#ef4444"}}/>
                <div className="map-dot" style={{background:"#f59e0b"}}/>
                <div className="map-dot" style={{background:"#22c55e"}}/>
              </div>
              <span style={{fontSize:11,color:"rgba(255,255,255,0.4)",fontWeight:600}}>BharatMap Live Tracker</span>
              <span style={{fontSize:11,color:"#22c55e",fontWeight:600}}>● LIVE</span>
            </div>
            <GPSMapSVG/>
            <div className="mini-stats">
              <div className="ms"><div className="ms-label">Active</div><div className="ms-val" style={{color:"#22c55e"}}>2</div></div>
              <div className="ms"><div className="ms-label">Idle</div><div className="ms-val" style={{color:"#f59e0b"}}>1</div></div>
              <div className="ms"><div className="ms-label">Speed</div><div className="ms-val" style={{color:"#FF6B00",fontFamily:"'Fira Code',monospace",fontSize:13}}>58 km/h</div></div>
            </div>
            <div className="alert-strip">
              <span>🔔</span><span>Speeding alert — HR26-AB1234 crossed 80 km/h near NH-48</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Ticker = () => {
  const items = ["✅ Authorized GPS Dealer – Gurugram","🚗 Car · Bike · Truck · Bus Trackers","⚡ Same-Day Installation Available","🇮🇳 Made-in-India Compatible Devices","📦 Bulk Orders Welcome","🔧 Free Annual Maintenance","💳 EMI Available","🛡️ 1-Year Device Warranty","📍 Basai Enclave, Sector 9B, Gurugram"];
  const doubled = [...items,...items];
  return (
    <div className="ticker">
      <div className="ticker-inner">
        {doubled.map((t,i)=><span className="ticker-item" key={i}>{t}<span className="ticker-sep">|</span></span>)}
      </div>
    </div>
  );
};

const products = [
  { icon:"🔌", bg:"#fff8f0", name:"OBD GPS Tracker", desc:"Plug directly into your car's OBD port. Zero wiring. Ready in 60 seconds.", specs:["4G LTE","OBD-II Plug","Live Tracking","No Installation"], price:"₹1,999", badge:"Bestseller" },
  { icon:"⚡", bg:"#f0fff4", name:"Hardwired GPS Tracker", desc:"Permanently wired to your vehicle's battery. Tamper-proof & always on.", specs:["Hardwired","Anti-Tamper","All Vehicles","4G Network"], price:"₹2,499", badge:"Fleet Pick" },
  { icon:"🔋", bg:"#fff0f0", name:"Battery GPS Tracker", desc:"Magnetic, completely wireless. Hide it anywhere. 30-day battery life.", specs:["No Wiring","Magnetic Mount","30-day Battery","IP67 Rated"], price:"₹2,999", badge:"Anti-Theft" },
  { icon:"🏍️", bg:"#f0f7ff", name:"Bike GPS Tracker", desc:"Waterproof, compact tracker built specifically for two-wheelers.", specs:["Waterproof","Compact","Bike Mount","SOS Button"], price:"₹1,799", badge:"Popular" },
  { icon:"🚚", bg:"#fff8f0", name:"Commercial Fleet Tracker", desc:"Enterprise-grade tracker for trucks, tempos & fleet management.", specs:["Fleet Ready","Driver Analytics","Fuel Sensor","CAN Bus"], price:"₹3,499", badge:"Enterprise" },
  { icon:"🚌", bg:"#f0fff4", name:"School Bus Tracker", desc:"Live location sharing for parents. Panic button & route recording.", specs:["Panic Button","Parent App","Route History","RFID Ready"], price:"₹2,799", badge:"School Safe" },
];

const Products = () => (
  <section className="section section-bg" id="products">
    <div className="container">
      <div className="sh center">
        <div className="chip chip-saffron">📦 Our Products</div>
        <h2 className="section-title">GPS Tracking Devices We Sell</h2>
        <p className="section-sub">Genuine, warranty-backed devices with pan-India compatible SIM cards. Delivery across Gurugram & Delhi NCR same day.</p>
      </div>
      <div className="products-grid">
        {products.map(p=>(
          <div className="product-card" key={p.name}>
            <div className="product-img" style={{background:p.bg}}>
              <span>{p.icon}</span>
              <div className="product-badge">{p.badge}</div>
            </div>
            <div className="product-body">
              <div className="product-name">{p.name}</div>
              <div className="product-desc">{p.desc}</div>
              <div className="product-specs">{p.specs.map(s=><span className="spec-tag" key={s}>{s}</span>)}</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div className="product-price">{p.price}<span className="tax"> +GST</span></div>
                {/* Enquire goes to WhatsApp with product name pre-filled */}
                <a
                  href={`https://wa.me/${PHONE}?text=${encodeURIComponent(`Hi BharatMap, I'm interested in the ${p.name} (${p.price}). Please share more details.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{padding:"8px 16px",fontSize:13}}
                >
                  Enquire
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const services = [
  { icon:"🔧", title:"Device Installation", desc:"Certified technicians install your GPS device at your doorstep or our Gurugram shop. OBD, hardwired & bike installs." },
  { icon:"📱", title:"Software Setup", desc:"We configure the tracking app (iOS & Android), create your account, and train you to use the dashboard." },
  { icon:"🛡️", title:"AMC & Maintenance", desc:"Annual Maintenance Contracts for fleets. Includes device health checks, SIM renewal & software updates." },
  { icon:"📦", title:"Bulk Fleet Supply", desc:"Supply and install GPS devices for entire fleets. Custom pricing for 10+ vehicles. Delivery across Haryana." },
  { icon:"🔔", title:"Alert Configuration", desc:"Set up custom alerts: speeding, geofence, ignition, fuel theft, harsh braking. We handle the full setup." },
  { icon:"📊", title:"Fleet Reports", desc:"Monthly fleet performance reports, fuel efficiency analysis, and driver scorecard setup for your business." },
  { icon:"🆘", title:"24/7 Support", desc:"Round-the-clock support via phone and WhatsApp. Device replacement within 24 hours under warranty." },
  { icon:"🔄", title:"SIM & Data Plans", desc:"Flexible monthly and annual data plans for your tracker SIM. Pan-India 4G coverage included." },
];

const Services = () => (
  <section className="section section-alt" id="services">
    <div className="container">
      <div className="sh center">
        <div className="chip chip-green">🔧 Services</div>
        <h2 className="section-title">End-to-End GPS Services</h2>
        <p className="section-sub">We don't just sell devices — we install, configure, support, and maintain your entire GPS tracking setup.</p>
      </div>
      <div className="services-grid">
        {services.map(s=>(
          <div className="service-card" key={s.title}>
            <div className="service-icon">{s.icon}</div>
            <div className="service-title">{s.title}</div>
            <div className="service-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const whyPoints = [
  { icon:"🏆", bg:"var(--saffron-light)", title:"5.0 ★ Google Rating", desc:"Rated 5 stars by 20+ verified customers on Google. Our reputation is built on honest service and genuine products." },
  { icon:"🇮🇳", bg:"var(--green-light)", title:"Authorized Dealer in Gurugram", desc:"We are an authorized GPS device dealer. Every product comes with a genuine manufacturer warranty and proper billing." },
  { icon:"⚡", bg:"#fff8f0", title:"Same-Day Installation", desc:"Book before 12 PM and get your GPS device installed the same day at your home, office, or our Basai Enclave shop." },
  { icon:"💰", bg:"var(--saffron-light)", title:"Best Prices in NCR", desc:"We offer the most competitive prices for GPS trackers in Gurugram. No hidden charges. GST invoice provided." },
  { icon:"📞", bg:"var(--blue-light)", title:"Dedicated After-Sales Support", desc:"A dedicated support team reachable on WhatsApp and phone. We don't disappear after the sale." },
  { icon:"🔋", bg:"var(--green-light)", title:"1-Year Device Warranty", desc:"All devices come with a full 1-year replacement warranty. Defective device? We replace it, no questions asked." },
];

const WhyUs = () => (
  <section className="section section-bg" id="why-us">
    <div className="container">
      <div className="why-grid">
        <div>
          <div className="chip chip-saffron">⭐ Why Choose Us</div>
          <h2 className="section-title">Why Gurugram Trusts BharatMap</h2>
          <p className="section-sub" style={{marginBottom:32}}>6+ years of serving vehicle owners and fleet businesses across Gurugram, Delhi NCR, and Haryana.</p>
          {whyPoints.map(w=>(
            <div className="why-card" key={w.title}>
              <div className="why-icon" style={{background:w.bg}}>{w.icon}</div>
              <div><div className="why-title">{w.title}</div><div className="why-desc">{w.desc}</div></div>
            </div>
          ))}
        </div>
        <div>
          <div className="gurugram-card">
            <div style={{background:"var(--navy)",padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{color:"#fff",fontSize:13,fontWeight:700}}>📍 Our Location — Gurugram</span>
              <a href="https://maps.google.com/?q=BHARATMAP,Basai+Enclave,Gurugram" target="_blank" rel="noreferrer" className="btn btn-primary" style={{padding:"5px 12px",fontSize:11}}>Open in Maps</a>
            </div>
            <svg viewBox="0 0 400 300" style={{width:"100%",display:"block",background:"#e8edf5"}}>
              <rect width="400" height="300" fill="#e8edf5"/>
              <rect x="0" y="120" width="400" height="10" fill="#c8cfd8"/>
              <rect x="0" y="200" width="400" height="8" fill="#c8cfd8"/>
              <rect x="140" y="0" width="10" height="300" fill="#c8cfd8"/>
              <rect x="250" y="0" width="8" height="300" fill="#c8cfd8"/>
              <rect x="320" y="0" width="6" height="300" fill="#c8cfd8"/>
              <text x="10" y="115" fontSize="9" fill="#8a95a3" fontFamily="Plus Jakarta Sans" fontWeight="600">NH-48 (Delhi–Gurgaon Expressway)</text>
              <text x="10" y="196" fontSize="9" fill="#8a95a3" fontFamily="Plus Jakarta Sans" fontWeight="600">Basai Road</text>
              <text x="146" y="50" fontSize="9" fill="#8a95a3" fontFamily="Plus Jakarta Sans" fontWeight="600">Sector 9A</text>
              <text x="256" y="50" fontSize="9" fill="#8a95a3" fontFamily="Plus Jakarta Sans" fontWeight="600">Sector 9B</text>
              <rect x="148" y="205" width="96" height="85" rx="4" fill="#d8e4d0" opacity="0.7"/>
              <text x="196" y="253" fontSize="9" fill="#138808" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="700">Basai Village</text>
              <circle cx="196" cy="220" r="20" fill="rgba(255,107,0,0.15)"/>
              <circle cx="196" cy="220" r="12" fill="rgba(255,107,0,0.3)"/>
              <circle cx="196" cy="220" r="7" fill="#FF6B00"/>
              <circle cx="196" cy="220" r="3" fill="#fff"/>
              <rect x="158" y="200" width="76" height="16" rx="4" fill="#FF6B00"/>
              <text x="196" y="211.5" fontSize="9" fill="#fff" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="800">BHARATMAP</text>
              <text x="196" y="240" fontSize="8" fill="#FF6B00" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="700">Basai Enclave, Sec 9B</text>
              <text x="250" y="270" fontSize="8" fill="#8a95a3" fontFamily="Plus Jakarta Sans">PIN: 122006</text>
            </svg>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:16}}>
            {[["🚗","OBD Devices","In stock"],["🏍️","Bike Trackers","In stock"],["🚚","Fleet Units","Bulk available"],["🔧","Installation","Same day"]].map(([ic,l,s])=>(
              <div key={l} style={{background:"var(--surface)",border:"1.5px solid var(--border)",borderRadius:"var(--r)",padding:"14px 16px",display:"flex",gap:10,alignItems:"center"}}>
                <span style={{fontSize:22}}>{ic}</span>
                <div><div style={{fontSize:13,fontWeight:800}}>{l}</div><div style={{fontSize:11,color:"var(--green)",fontWeight:600}}>{s}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const brands = ["Teltonika","Concox","Meitrack","Queclink","Ruptela","Syrus","Eelink","StarCom","Minifinder","CalAmp","Ruptela","Axcessa"];

const Brands = () => (
  <section className="section-sm section-alt" style={{padding:"40px 0"}}>
    <div className="container">
      <p style={{textAlign:"center",fontSize:12,fontWeight:700,color:"var(--text3)",letterSpacing:"0.07em",textTransform:"uppercase",marginBottom:20}}>Authorized for all major GPS brands</p>
      <div className="brands-row">
        {brands.map(b=><div className="brand-pill" key={b}>{b}</div>)}
      </div>
    </div>
  </section>
);

const areas = ["Gurugram (All Sectors)","Delhi (All Areas)","Faridabad","Manesar","Bahadurgarh","Rewari","Jhajjar","Palwal","Ghaziabad","Noida","Greater Noida","Sonipat","Rohtak","Hisar","Panipat","Ambala","Karnal","Chandigarh","Jaipur","Alwar"];

const Coverage = () => (
  <section className="section section-bg" id="coverage">
    <div className="container">
      <div className="coverage-grid">
        <div>
          <div className="chip chip-green">📍 Service Area</div>
          <h2 className="section-title">We Deliver & Install Across NCR & Haryana</h2>
          <p className="section-sub" style={{marginBottom:28}}>Based in Gurugram, we ship devices and deploy technicians across the entire Delhi NCR region and Haryana. Bulk fleet orders handled pan-India.</p>
          <ul className="coverage-list">
            {areas.map(a=>(
              <li key={a}><span className="cov-dot"/>{a}</li>
            ))}
          </ul>
          <div style={{marginTop:28,padding:"16px 20px",background:"var(--saffron-light)",borderRadius:"var(--r)",border:"1.5px solid rgba(255,107,0,0.2)"}}>
            <div style={{fontSize:14,fontWeight:800,color:"var(--saffron)",marginBottom:4}}>📦 Outside this list?</div>
            <div style={{fontSize:13,color:"var(--text2)"}}>We ship devices across India with courier. Call us for shipping rates and delivery time.</div>
          </div>
        </div>
        <div>
          <div className="sh">
            <div className="chip chip-saffron">📊 By the Numbers</div>
            <h3 style={{fontSize:26,fontWeight:900,letterSpacing:"-0.02em",marginBottom:8}}>Trusted across the region</h3>
          </div>
          {[["50,000+","GPS Devices installed across NCR & Haryana","var(--saffron)"],["500+","Fleet clients actively tracked","var(--green)"],["20+","Cities with active installations","var(--blue)"],["6+","Years of experience & expertise","var(--saffron)"]].map(([v,l,c])=>(
            <div key={l} style={{display:"flex",gap:18,alignItems:"center",padding:"16px 0",borderBottom:"1px solid var(--border)"}}>
              <div style={{fontSize:32,fontWeight:900,color:c,letterSpacing:"-0.03em",minWidth:100}}>{v}</div>
              <div style={{fontSize:14,color:"var(--text2)"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const reviews = [
  { stars:5, text:"Got my truck fleet tracked through BharatMap. Excellent service, installed 12 devices in one day. The team is very professional and the devices work perfectly on NH-48.", name:"Suresh Yadav", role:"Truck Fleet Owner, Manesar", color:"#FF6B00" },
  { stars:5, text:"Bought an OBD tracker for my car. Simple plug-in, live location works great. BharatMap was very helpful in setting up the app. Highly recommended in Gurgaon!", name:"Ritu Sharma", role:"Car Owner, Sector 14, Gurugram", color:"#138808" },
  { stars:5, text:"My son's school bus now has a tracker from BharatMap. I can see live location every morning. Peace of mind is priceless. Price was very reasonable too.", name:"Meena Agarwal", role:"Parent, DLF Phase 2", color:"#1a56db" },
  { stars:5, text:"Best GPS supplier in Gurgaon! Installed hardwired tracker in my auto. Fast installation, genuine product, and bill provided. Will recommend to all auto drivers.", name:"Ramesh Kumar", role:"Auto Rickshaw Owner, Basai Village", color:"#d97706" },
  { stars:5, text:"Used BharatMap for our cab fleet of 30 vehicles. Competitive pricing, professional installation team, and solid after-sales support. Keep it up!", name:"Ajay Verma", role:"Cab Aggregator, Gurugram", color:"#FF6B00" },
  { stars:5, text:"My bike was stolen once. Now I have BharatMap tracker on all 3 of my bikes. Geofence alert works instantly. Very helpful staff at the shop.", name:"Vikash Singh", role:"Bike Owner, Palam Vihar", color:"#138808" },
];

const Reviews = () => (
  <section className="section section-alt" id="reviews">
    <div className="container">
      <div className="sh center">
        <div className="chip chip-saffron">⭐ Reviews</div>
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-sub">Verified Google reviews from real customers in Gurugram & Delhi NCR.</p>
      </div>
      <div className="google-badge" style={{justifyContent:"center",marginBottom:36,maxWidth:340,margin:"0 auto 36px"}}>
        <div className="google-g" style={{color:"#4285F4",fontFamily:"serif"}}>G</div>
        <div className="google-info">
          <div className="google-score">5.0 ★★★★★</div>
          <div className="google-label">Based on 20 Google Reviews · Gurugram GPS Supplier</div>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map(r=>(
          <div className="review-card" key={r.name}>
            <div className="rstar">{"★".repeat(r.stars)}</div>
            <p className="rtext">"{r.text}"</p>
            <div className="rauthor">
              <div className="ravatar" style={{background:r.color}}>{r.name[0]}</div>
              <div><div className="rname">{r.name}</div><div className="rrole">{r.role}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Contact — phone & email are clickable ─────────────────────────────────────
const Contact = () => (
  <section className="section section-bg" id="contact">
    <div className="container">
      <div className="sh center">
        <div className="chip chip-green">📞 Contact Us</div>
        <h2 className="section-title">Visit Us or Get in Touch</h2>
        <p className="section-sub">Walk into our Basai Enclave store or reach us online. We're here Mon–Sat, 9 AM to 7 PM.</p>
      </div>
      <div className="contact-grid">
        <div>
          {/* Address */}
          <div className="contact-item">
            <div className="contact-icon-box" style={{background:"var(--saffron-light)"}}>📍</div>
            <div>
              <div className="contact-label">Our Address</div>
              <div className="contact-val" style={{whiteSpace:"pre-line"}}>{"KHASRA NO 253, KHEWAT NO.152, KHOTINI\nBasal Enclave, Gali No.1\nNear Indian Petrol Pump, Sector 9B\nGurugram, Haryana — 122006"}</div>
              <div className="contact-sub">PIN: 122006</div>
            </div>
          </div>

          {/* Phone — clickable tel: link */}
          <div className="contact-item">
            <div className="contact-icon-box" style={{background:"var(--green-light)"}}>📞</div>
            <div>
              <div className="contact-label">Phone / WhatsApp</div>
              <a href={CALL_LINK} className="contact-val" style={{display:"block",color:"var(--saffron)"}}>{PHONE_DISPLAY}</a>
              <div className="contact-sub">Tap to call or WhatsApp</div>
            </div>
          </div>

          {/* Email — clickable mailto: link */}
          <div className="contact-item">
            <div className="contact-icon-box" style={{background:"var(--blue-light)"}}>📧</div>
            <div>
              <div className="contact-label">Email</div>
              <a href={MAIL_LINK} className="contact-val" style={{display:"block",color:"var(--blue)"}}>{EMAIL}</a>
              <div className="contact-sub">Reply within 2 hours</div>
            </div>
          </div>

          <div style={{marginTop:8,background:"var(--surface2)",borderRadius:"var(--r)",padding:"18px 20px",border:"1px solid var(--border)"}}>
            <div style={{fontSize:13,fontWeight:800,marginBottom:12}}>🕐 Business Hours</div>
            <table className="hours-table">
              <tbody>
                {[["Monday – Friday","9:00 AM – 7:00 PM"],["Saturday","9:00 AM – 5:00 PM"],["Sunday","Closed (WhatsApp Available)"]].map(([d,t])=>(
                  <tr key={d}><td>{d}</td><td>{t}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA buttons — proper anchor tags with tel: and wa.me */}
          <div style={{display:"flex",gap:10,marginTop:18}}>
            <a href={CALL_LINK} className="btn btn-primary btn-lg" style={{flex:1,justifyContent:"center"}}>📞 Call Now</a>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-green btn-lg" style={{flex:1,justifyContent:"center"}}>💬 WhatsApp</a>
          </div>
        </div>
        <div>
          {/* Location card — no iframe, works everywhere */}
          <div style={{borderRadius:"var(--r-lg)",overflow:"hidden",border:"1.5px solid var(--border)",boxShadow:"var(--shadow-lg)",height:"100%",minHeight:440,display:"flex",flexDirection:"column"}}>
            {/* SVG map visual */}
            <div style={{flex:1,background:"#e8edf5",position:"relative"}}>
              <svg viewBox="0 0 480 320" style={{width:"100%",height:"100%",display:"block"}}>
                <rect width="480" height="320" fill="#e8edf5"/>
                {/* roads */}
                <rect x="0" y="140" width="480" height="12" fill="#c8cfd8"/>
                <rect x="0" y="230" width="480" height="10" fill="#c8cfd8"/>
                <rect x="160" y="0" width="12" height="320" fill="#c8cfd8"/>
                <rect x="300" y="0" width="10" height="320" fill="#c8cfd8"/>
                <rect x="390" y="0" width="7" height="320" fill="#c8cfd8"/>
                {/* blocks */}
                <rect x="4" y="4" width="150" height="130" rx="4" fill="#d8dde8" opacity="0.6"/>
                <rect x="178" y="4" width="116" height="130" rx="4" fill="#d8dde8" opacity="0.6"/>
                <rect x="316" y="4" width="68" height="130" rx="4" fill="#d8dde8" opacity="0.5"/>
                <rect x="399" y="4" width="77" height="130" rx="4" fill="#d8dde8" opacity="0.5"/>
                <rect x="4" y="158" width="150" height="66" rx="4" fill="#d8dde8" opacity="0.5"/>
                <rect x="178" y="158" width="116" height="66" rx="4" fill="#d8dde8" opacity="0.6"/>
                <rect x="316" y="158" width="68" height="66" rx="4" fill="#d8dde8" opacity="0.5"/>
                <rect x="178" y="246" width="116" height="70" rx="4" fill="#d8e4d0" opacity="0.7"/>
                {/* road labels */}
                <text x="8" y="136" fontSize="9" fill="#8a95a3" fontFamily="sans-serif" fontWeight="600">NH-48 (Delhi–Gurgaon Expressway)</text>
                <text x="8" y="226" fontSize="9" fill="#8a95a3" fontFamily="sans-serif" fontWeight="600">Basai Road</text>
                <text x="168" y="60" fontSize="9" fill="#8a95a3" fontFamily="sans-serif" fontWeight="600">Sector 9A</text>
                <text x="310" y="60" fontSize="9" fill="#8a95a3" fontFamily="sans-serif" fontWeight="600">Sector 9B</text>
                <text x="236" y="286" fontSize="9" fill="#138808" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">Basai Village</text>
                {/* pulse rings */}
                <circle cx="236" cy="262" r="34" fill="rgba(255,107,0,0.08)"/>
                <circle cx="236" cy="262" r="22" fill="rgba(255,107,0,0.15)"/>
                <circle cx="236" cy="262" r="13" fill="rgba(255,107,0,0.28)"/>
                <circle cx="236" cy="262" r="7" fill="#FF6B00"/>
                <circle cx="236" cy="262" r="3" fill="#fff"/>
                {/* label */}
                <rect x="188" y="238" width="96" height="18" rx="5" fill="#FF6B00"/>
                <text x="236" y="250.5" fontSize="9" fill="#fff" textAnchor="middle" fontFamily="sans-serif" fontWeight="800">BHARATMAP HQ</text>
                <text x="236" y="278" fontSize="8" fill="#FF6B00" textAnchor="middle" fontFamily="sans-serif" fontWeight="700">Basai Enclave, Sec 9B · 122006</text>
                {/* compass */}
                <circle cx="452" cy="22" r="14" fill="rgba(255,255,255,0.7)" stroke="#c8cfd8" strokeWidth="1"/>
                <text x="452" y="17" fontSize="9" fill="#555" textAnchor="middle" fontWeight="800">N</text>
                <line x1="452" y1="14" x2="452" y2="11" stroke="#FF6B00" strokeWidth="2"/>
              </svg>
            </div>
            {/* Address strip */}
            <div style={{background:"var(--navy)",padding:"20px 24px"}}>
              <div style={{fontSize:12,fontWeight:700,color:"rgba(255,255,255,0.4)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:8}}>Our Store Address</div>
              <div style={{fontSize:14,color:"#fff",fontWeight:600,lineHeight:1.7,marginBottom:16}}>
                KHASRA NO 253, Basai Enclave, Gali No.1<br/>
                Near Indian Petrol Pump, Sector 9B<br/>
                Gurugram, Haryana — 122006
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <a
                  href="https://maps.google.com/?q=Basai+Enclave+Sector+9B+Gurugram+Haryana"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{flex:1,justifyContent:"center"}}
                >📍 Open in Google Maps</a>
                <a
                  href="https://maps.google.com/?q=Basai+Enclave+Sector+9B+Gurugram+Haryana&dirflg=d"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-lg"
                  style={{flex:1,justifyContent:"center",background:"rgba(255,255,255,0.1)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)",fontSize:14,padding:"9px 20px"}}
                >🧭 Get Directions</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="cta-banner" style={{marginTop:56}}>
        <div>
          <div style={{fontSize:24,fontWeight:900,color:"#fff",letterSpacing:"-0.02em",marginBottom:6}}>Ready to protect your vehicle?</div>
          <div style={{fontSize:15,color:"rgba(255,255,255,0.8)"}}>Get a GPS tracker installed today. Same-day service in Gurugram.</div>
        </div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <a href={CALL_LINK} className="btn btn-navy btn-lg">📞 Call Now</a>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-lg" style={{background:"#fff",color:"var(--saffron)",fontWeight:800}}>💬 WhatsApp Order</a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="tricolor-bar" style={{marginBottom:0,opacity:0.4}}/>
    <div className="container" style={{paddingTop:48}}>
      <div className="footer-grid">
        <div>
          <div className="logo">
            <div className="logo-emblem">📡</div>
            <div className="logo-text">
              <div className="logo-name"><span style={{color:"var(--saffron)"}}>Bharat</span><span style={{color:"#fff"}}>Map</span></div>
              <div className="logo-tag" style={{color:"rgba(255,255,255,0.35)"}}>GPS Supplier · Gurugram</div>
            </div>
          </div>
          <p className="footer-desc">Gurugram's trusted GPS tracking device supplier and installer. Serving vehicle owners and fleet businesses across Delhi NCR and Haryana since 2018.</p>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.3)",lineHeight:1.7}}>
            <div>📍 Basai Enclave, Sector 9B, Gurugram — 122006</div>
            <div>
              <a href={CALL_LINK} style={{color:"rgba(255,255,255,0.3)",transition:"color 0.15s"}} onMouseOver={e=>e.target.style.color="#FF6B00"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.3)"}>📞 {PHONE_DISPLAY}</a>
              {" | "}
              <a href={MAIL_LINK} style={{color:"rgba(255,255,255,0.3)",transition:"color 0.15s"}} onMouseOver={e=>e.target.style.color="#FF6B00"} onMouseOut={e=>e.target.style.color="rgba(255,255,255,0.3)"}>📧 {EMAIL}</a>
            </div>
            <div style={{marginTop:10,display:"flex",gap:8}}>
              {["📘","𝕏","📸","▶"].map((s,i)=>(
                <div key={i} style={{width:32,height:32,borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,cursor:"pointer"}}>{s}</div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Products</div>
          <ul className="footer-links">
            {["OBD GPS Tracker","Hardwired Tracker","Bike Tracker","Battery Tracker","Fleet Tracker","School Bus Tracker"].map(l=><li key={l}><a href="#products" onClick={e=>{e.preventDefault();document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            {["Device Installation","Fleet Management","AMC Service","Bulk Orders","SIM & Data Plans","24/7 Support"].map(l=><li key={l}><a href="#services" onClick={e=>{e.preventDefault();document.getElementById('services')?.scrollIntoView({behavior:'smooth'})}}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Quick Links</div>
          <ul className="footer-links">
            {[["About Us","why-us"],["Why BharatMap","why-us"],["Coverage Area","coverage"],["Google Reviews","reviews"],["Contact Us","contact"],["Get a Quote","contact"]].map(([l,id])=><li key={l}><a href={`#${id}`} onClick={e=>{e.preventDefault();document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}}>{l}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 BharatMap GPS · Gurugram, Haryana, India · All rights reserved</span>
        <span>GST Registered · ISO Certified · 5.0★ on Google</span>
      </div>
    </div>
  </footer>
);

// ── WhatsApp float — anchor tag, not div ──────────────────────────────────────
const WhatsAppFloat = () => (
  <a
    href={WA_LINK}
    target="_blank"
    rel="noreferrer"
    className="whatsapp-float"
    title="Chat on WhatsApp"
    aria-label="Chat with us on WhatsApp"
  >
    💬
  </a>
);

export default function App() {
  return (
    <>
      <CSS />
      <Topbar />
      <Navbar />
      <Hero />
      <Ticker />
      <Products />
      <Services />
      <WhyUs />
      <Brands />
      <Coverage />
      <Reviews />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
