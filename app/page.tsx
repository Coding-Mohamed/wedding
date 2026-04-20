"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [phase, setPhase] = useState<"seal" | "opening" | "revealed" | "done">("seal");

  const handleSealClick = () => {
    if (phase !== "seal") return;
    setPhase("opening");
    // flap opens (1.8s) → card slides up (starts at 1.4s) → transition to full invite
    setTimeout(() => setPhase("revealed"), 1600);
    setTimeout(() => setPhase("done"), 4000);
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Cinzel:wght@400;500&display=swap");
        *,
        *::before,
        *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html,
        body {
          height: 100%;
          overflow: hidden;
          background: #e8ddd0;
        }
        .scene {
          width: 100%;
          height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(ellipse at 50% 40%, #ede3d5 0%, #ddd0c0 50%, #cfc0ae 100%);
        }
        .phone {
          width: 390px;
          height: 780px;
          border-radius: 44px;
          overflow: hidden;
          position: relative;
          box-shadow:
            0 40px 100px rgba(0, 0, 0, 0.35),
            0 10px 30px rgba(0, 0, 0, 0.2);
          background: #ede5d8;
        }
        @media (max-width: 430px) {
          .phone {
            width: 100vw;
            height: 100dvh;
            border-radius: 0;
          }
        }
        @media (max-height: 800px) {
          .phone {
            height: 100dvh;
          }
        }
      `}</style>
      <div className="scene">
        <div className="phone">
          <EnvelopeScene phase={phase} onSealClick={handleSealClick} />
        </div>
      </div>
    </>
  );
}

function EnvelopeScene({ phase, onSealClick }: { phase: "seal" | "opening" | "revealed" | "done"; onSealClick: () => void }) {
  const opening = phase === "opening" || phase === "revealed" || phase === "done";
  const cardUp = phase === "revealed" || phase === "done";
  const showInvite = phase === "done";

  return (
    <>
      <style>{`
        :root {
          --gold: #b8932a;
          --gold-l: #d4af50;
          --gold-d: rgba(140,105,25,0.6);
          --cream: #f5eedf;
          --parchment: #ede3cc;
          --env-base: #d4c4a0;
          --env-dark: #bfad88;
          --ink: #2a2318;
          --ink2: #4a3e28;
          --green1: #1e2e18;
          --green2: #2d4422;
          --green3: #3d5c30;
        }

        .wrap {
          width: 100%; height: 100%;
          position: relative;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(160deg, #ede5d5 0%, #e5d8c5 50%, #ddd0ba 100%);
          overflow: hidden;
          font-family: 'Cormorant Garamond', serif;
        }

        /* Soft warm glow center */
        .wrap::before {
          content: '';
          position: absolute;
          width: 300px; height: 300px;
          top: 50%; left: 50%; transform: translate(-50%,-60%);
          background: radial-gradient(ellipse, rgba(210,185,130,0.25) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ─── ENVELOPE ─── */
        .env-scene {
          position: relative;
          width: 300px; height: 210px;
          perspective: 1000px;
        }

        /* envelope body */
        .env-body {
          position: absolute; inset: 0;
          background: linear-gradient(150deg, #d8c99a 0%, #cfc08a 40%, #c8b880 100%);
          border: 1px solid rgba(160,130,60,0.35);
          border-radius: 3px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.15);
          overflow: hidden;
        }

        /* V shapes on sides and bottom */
        .env-left {
          position: absolute; top:0; left:0; bottom:0; width:150px;
          clip-path: polygon(0 0, 100% 50%, 0 100%);
          background: linear-gradient(90deg, #c8b870 0%, #d4c490 100%);
        }
        .env-right {
          position: absolute; top:0; right:0; bottom:0; width:150px;
          clip-path: polygon(100% 0, 0 50%, 100% 100%);
          background: linear-gradient(270deg, #c8b870 0%, #d4c490 100%);
        }
        .env-bottom {
          position: absolute; bottom:0; left:0; right:0; height:110px;
          clip-path: polygon(0 100%, 50% 0%, 100% 100%);
          background: linear-gradient(180deg, #cfc090 0%, #c4b47c 100%);
          border-top: 1px solid rgba(150,120,50,0.25);
        }

        /* ── THE FLAP ── */
        .env-flap {
          position: absolute; top:0; left:0; right:0; height:120px;
          clip-path: polygon(0 0, 100% 0, 50% 100%);
          background: linear-gradient(175deg, #d4c48a 0%, #c8b878 50%, #bfae70 100%);
          border-bottom: 1px solid rgba(150,120,50,0.2);
          transform-origin: top center;
          transform: rotateX(0deg);
          transition: transform 1.6s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
          z-index: 20;
          backface-visibility: visible;
        }
        /* inside face of flap */
        .env-flap::after {
          content: '';
          position: absolute; inset: 0;
          clip-path: polygon(2% 0, 98% 0, 50% 98%);
          background: linear-gradient(175deg, #e8ddb8 0%, #ddd0a0 100%);
          transform: rotateY(180deg) scaleX(-1);
          backface-visibility: visible;
        }
        .env-flap.open {
          transform: rotateX(-175deg);
        }

        /* ── CARD INSIDE ENVELOPE ── */
        .card-inside {
          position: absolute;
          bottom: 6px; left: 10px; right: 10px;
          height: 180px;
          z-index: 10;
          transform: translateY(100%);
          transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.8s;
          border-radius: 2px;
          overflow: hidden;
        }
        .card-inside.up {
          transform: translateY(-40px);
        }

        .card-paper {
          width: 100%; height: 100%;
          background: linear-gradient(160deg, #f8f2e4 0%, #f2e9d5 60%, #eee3cc 100%);
          border: 0.5px solid rgba(160,130,50,0.3);
          box-shadow: 0 -4px 20px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1);
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }

        .card-paper-inner {
          font-family: 'Cinzel', serif;
          font-size: 11px; letter-spacing: 3px;
          color: rgba(100,80,30,0.45);
          text-transform: uppercase;
        }

        /* Hex frame lines on peeking card */
        .card-paper::before {
          content: '';
          position: absolute;
          inset: 6px;
          border: 0.5px solid rgba(160,130,50,0.22);
          clip-path: polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px);
        }

        /* ── WAX SEAL ── */
        .seal-pos {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -38%);
          z-index: 30;
          cursor: pointer;
        }
        .seal-btn {
          width: 82px; height: 82px;
          border-radius: 50%; position: relative;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.15s ease;
        }
        .seal-btn:hover { transform: scale(1.04); }

        .wax {
          position: absolute; inset: 0; border-radius: 50%;
          background: radial-gradient(circle at 36% 30%,
            #c86018 0%, #a44c0e 26%, #7a360a 55%, #522206 80%, #341404 100%);
          box-shadow:
            0 0 0 2px rgba(150,85,15,0.3),
            0 6px 28px rgba(0,0,0,0.45),
            inset 0 3px 10px rgba(220,150,55,0.3),
            inset 0 -4px 10px rgba(0,0,0,0.45);
        }
        .wax-hi {
          position: absolute; top:9px; left:12px;
          width:26px; height:16px; border-radius:50%;
          background: radial-gradient(ellipse, rgba(255,200,90,0.2) 0%, transparent 80%);
        }

        /* Melt */
        .seal-btn.melting .wax {
          animation: melt 1.4s cubic-bezier(0.4,0,0.6,1) forwards;
        }
        .seal-btn.melting .etch { animation: etchOut 1s ease forwards; }
        .seal-btn.melting .wax-hi { animation: etchOut 0.7s ease forwards; }
        .seal-btn.melting .ring { opacity:0; transition: opacity 0.4s; }

        @keyframes melt {
          0%   { border-radius:50%; transform:scale(1) scaleY(1); filter:blur(0); opacity:1; }
          20%  { border-radius:50%; transform:scale(1.05) scaleY(1.04); }
          45%  { border-radius:46% 54% 42% 58%/54% 44% 56% 46%;
                 transform:scale(1.12) scaleY(1.06); filter:blur(0.5px); opacity:.95; }
          68%  { border-radius:42% 58% 58% 42%/36% 54% 46% 64%;
                 transform:scale(1.2) scaleY(1.0); filter:blur(3px); opacity:.75; }
          85%  { border-radius:50% 50% 64% 36%/28% 52% 58% 72%;
                 transform:scale(1.28) scaleY(0.84); filter:blur(7px); opacity:.45; }
          100% { border-radius:55% 45% 70% 30%/22% 55% 50% 78%;
                 transform:scale(1.38) scaleY(0.6); filter:blur(14px); opacity:0; }
        }
        @keyframes etchOut {
          0%{opacity:1} 40%{opacity:.75} 100%{opacity:0}
        }

        /* rings */
        .ring {
          position:absolute; border-radius:50%;
          border:1px solid rgba(150,85,15,0.28);
          pointer-events:none;
          animation: rp 2.8s ease-out infinite;
        }
        .r1{inset:-11px;animation-delay:0s}
        .r2{inset:-21px;animation-delay:.9s;border-color:rgba(150,85,15,.16)}
        .r3{inset:-33px;animation-delay:1.8s;border-color:rgba(150,85,15,.08)}
        @keyframes rp {
          0%{transform:scale(.9);opacity:1} 100%{transform:scale(1.08);opacity:0}
        }

        .hint-txt {
          position: absolute; bottom: 42px;
          font-family: 'Cormorant Garamond', serif;
          font-style: italic; font-size: 13px;
          color: rgba(100,80,30,0.45);
          letter-spacing: 1.5px;
          animation: hb 3s ease-in-out infinite;
          transition: opacity .5s;
        }
        .hint-txt.hide { opacity: 0; }
        @keyframes hb { 0%,100%{opacity:.45} 50%{opacity:.8} }

        /* ─── FULL INVITE ─── */
        .full-invite {
          position: absolute; inset: 0;
          background: linear-gradient(155deg, #ede5d5 0%, #e8dfc8 50%, #dfd4ba 100%);
          opacity: 0;
          pointer-events: none;
          overflow-y: auto;
          transition: opacity 1s ease;
          display: flex; align-items: flex-start; justify-content: center;
          padding: 28px 20px 40px;
        }
        .full-invite.show {
          opacity: 1;
          pointer-events: all;
        }

        /* Acrylic card */
        .inv-card {
          position: relative;
          width: 100%;
          background: linear-gradient(148deg,
            rgba(252,247,238,0.96) 0%,
            rgba(255,252,244,0.93) 45%,
            rgba(245,237,220,0.95) 100%);
          clip-path: polygon(
            16px 0%, calc(100% - 16px) 0%,
            100% 16px, 100% calc(100% - 16px),
            calc(100% - 16px) 100%, 16px 100%,
            0% calc(100% - 16px), 0% 16px
          );
          padding: 44px 30px 42px;
          box-shadow:
            0 20px 60px rgba(0,0,0,0.22),
            0 6px 20px rgba(0,0,0,0.14),
            inset 0 1px 0 rgba(255,255,255,0.9);
          overflow: hidden;
        }

        /* Card light sheen */
        .inv-card::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.35) 0%, transparent 45%),
            radial-gradient(ellipse at 75% 85%, rgba(190,175,140,0.12) 0%, transparent 48%);
          pointer-events: none;
        }

        /* Gold hex frame */
        .inv-frame {
          position: absolute; inset: 8px; pointer-events: none;
        }
        .inv-frame svg { width:100%; height:100%; }

        /* Botanicals */
        .bot {
          position: absolute; pointer-events: none;
          transition: opacity 1.8s ease, transform 1.8s cubic-bezier(.16,1,.3,1);
        }
        .bot-tl { top:-14px; left:-14px; width:170px; height:155px; }
        .bot-br { bottom:-10px; right:-12px; width:140px; height:130px; }

        /* Staggered content */
        .ci {
          position: relative; z-index: 2;
          text-align: center;
          opacity: 0; transform: translateY(14px);
          animation: none;
        }
        .ci.in {
          animation: ciIn 0.9s cubic-bezier(.16,1,.3,1) forwards;
        }
        @keyframes ciIn {
          to { opacity:1; transform:translateY(0); }
        }

        /* Gold lines */
        .gline {
          height: 1px; margin: 0 auto;
          background: linear-gradient(to right, transparent, var(--gold), transparent);
          width: 0;
          transition: width 1.5s cubic-bezier(.4,0,.2,1);
        }
        .gline.open { width: 200px; }
        .gline.open.short { width: 88px; }
        .gline.mb { margin-bottom: 13px; }

        /* Typography */
        .t-mono {
          font-family: 'Cinzel', serif; font-size: 23px; font-weight: 500;
          color: var(--gold); letter-spacing: 7px;
          text-shadow: 0 1px 4px rgba(80,55,0,.15);
          margin-bottom: 13px;
        }
        .t-smcap {
          font-family: 'Cinzel', serif; font-size: 8.5px;
          letter-spacing: 3.5px; text-transform: uppercase;
          color: var(--ink2); opacity: .65; margin-bottom: 3px;
        }
        .t-smcap2 {
          font-family: 'Cinzel', serif; font-size: 7.5px;
          letter-spacing: 2.5px; text-transform: uppercase;
          color: var(--ink2); opacity: .5; margin-bottom: 13px;
        }
        .t-name {
          font-family: 'Cinzel', serif; font-size: 15.5px; font-weight: 500;
          color: var(--gold); letter-spacing: 2px; text-transform: uppercase;
          line-height: 1.25; text-shadow: 0 1px 5px rgba(80,55,0,.1);
        }
        .t-amp {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: 22px; color: var(--gold-d);
          display: block; margin: 3px 0 4px;
        }
        .t-italic {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: 13px; color: var(--ink2); opacity: .7;
          letter-spacing: .4px; margin-bottom: 13px;
        }

        /* Date row */
        .date-row {
          display: flex; align-items: center; justify-content: center; gap: 0;
          border-top: 1px solid rgba(150,115,35,.2);
          border-bottom: 1px solid rgba(150,115,35,.2);
          padding: 10px 0; margin-bottom: 0;
        }
        .dr-side { flex:1; text-align:center; }
        .dr-lbl {
          font-family:'Cinzel',serif; font-size:7.5px; letter-spacing:2px;
          text-transform:uppercase; color:var(--ink2); opacity:.58;
          display:block; margin-bottom:2px;
        }
        .dr-div {
          height:1px; margin:3px auto; width:55%;
          background:linear-gradient(to right,transparent,rgba(150,115,35,.4),transparent);
        }
        .dr-val {
          font-family:'Cormorant Garamond',serif; font-style:italic;
          font-size:14px; color:var(--ink); opacity:.8;
        }
        .dr-mid {
          display:flex; flex-direction:column; align-items:center; padding:0 14px;
          border-left:1px solid rgba(150,115,35,.25);
          border-right:1px solid rgba(150,115,35,.25);
        }
        .dr-top {
          font-family:'Cinzel',serif; font-size:7px; letter-spacing:2px;
          text-transform:uppercase; color:var(--ink2); opacity:.5; margin-bottom:1px;
        }
        .dr-num {
          font-family:'Cinzel',serif; font-size:36px; font-weight:400;
          color:var(--gold); line-height:1;
          text-shadow:0 2px 8px rgba(80,55,0,.18);
        }
        .dr-year {
          font-family:'Cormorant Garamond',serif; font-style:italic;
          font-size:11px; color:var(--ink2); opacity:.5; margin-top:1px; letter-spacing:1px;
        }

        /* Nikkah box */
        .nikkah-box {
          text-align:center; padding:12px 0 2px;
        }
        .nk-title {
          font-family:'Cinzel',serif; font-size:9px; letter-spacing:3.5px;
          text-transform:uppercase; color:var(--gold); opacity:.88; margin-bottom:5px;
        }
        .nk-time {
          font-family:'Cormorant Garamond',serif; font-style:italic;
          font-size:18px; color:var(--ink); opacity:.82; margin-bottom:2px;
        }
        .nk-sub {
          font-family:'Cormorant Garamond',serif; font-style:italic;
          font-size:11px; color:var(--ink2); opacity:.5;
        }

        /* Address */
        .addr-box {
          text-align:center; padding:12px 0 0;
          border-top:1px solid rgba(150,115,35,.18); margin-top:12px;
        }
        .addr-lbl {
          font-family:'Cinzel',serif; font-size:7.5px; letter-spacing:3px;
          text-transform:uppercase; color:var(--gold-d); margin-bottom:6px; display:block;
        }
        .addr-line {
          font-family:'Cinzel',serif; font-size:11px; letter-spacing:1.5px;
          text-transform:uppercase; color:var(--ink); opacity:.7; line-height:1.8;
        }

        /* Mini seal bottom */
        .mini-seal {
          position:absolute; bottom:10px; left:50%; transform:translateX(-50%) scale(0);
          opacity:0; z-index:5;
          transition: transform 1.3s cubic-bezier(.34,1.56,.64,1) .5s,
                      opacity .9s ease .5s;
        }
        .mini-seal.pop { transform:translateX(-50%) scale(1); opacity:1; }
        .mini-wax {
          width:34px;height:34px;border-radius:50%;
          background:radial-gradient(circle at 36% 30%,#c86018,#7a360a 55%,#341404);
          box-shadow:0 3px 12px rgba(0,0,0,.3),inset 0 2px 5px rgba(220,150,55,.22);
          display:flex;align-items:center;justify-content:center;
        }
      `}</style>

      <div className="wrap">
        {/* ── ENVELOPE SCENE ── */}
        <div className="env-scene" style={{ display: showInvite ? "none" : "block" }}>
          <div className="env-body">
            <div className="env-left" />
            <div className="env-right" />
            <div className="env-bottom" />

            {/* Card peeking up */}
            <div className={`card-inside ${cardUp ? "up" : ""}`}>
              <div className="card-paper">
                <span className="card-paper-inner">M · R</span>
              </div>
            </div>

            {/* Flap */}
            <div className={`env-flap ${opening ? "open" : ""}`} />
          </div>

          {/* Wax seal */}
          <div className="seal-pos" onClick={onSealClick}>
            <div className={`seal-btn ${opening ? "melting" : ""}`}>
              <div className="ring r1" />
              <div className="ring r2" />
              <div className="ring r3" />
              <div className="wax" />
              <div className="wax-hi" />
              <svg className="etch" style={{ position: "relative", zIndex: 2, width: "66px", height: "66px" }} viewBox="0 0 66 66" fill="none">
                <circle cx="33" cy="33" r="28" stroke="rgba(240,195,85,.44)" strokeWidth=".7" />
                <circle cx="33" cy="33" r="23" stroke="rgba(240,195,85,.26)" strokeWidth=".44" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => {
                  const r = (a * Math.PI) / 180;
                  return <circle key={i} cx={33 + 26 * Math.cos(r)} cy={33 + 26 * Math.sin(r)} r=".85" fill="rgba(240,195,85,.38)" />;
                })}
                <text x="21" y="30" fontFamily="Georgia,serif" fontSize="11" fill="rgba(240,195,85,.82)" fontStyle="italic" textAnchor="middle">
                  M
                </text>
                <line x1="27" y1="33" x2="39" y2="33" stroke="rgba(240,195,85,.32)" strokeWidth=".5" />
                <text x="45" y="40" fontFamily="Georgia,serif" fontSize="11" fill="rgba(240,195,85,.82)" fontStyle="italic" textAnchor="middle">
                  R
                </text>
                <path d="M16 44 Q20 40 24 44" stroke="rgba(210,170,65,.32)" strokeWidth=".7" fill="none" />
                <path d="M42 44 Q46 40 50 44" stroke="rgba(210,170,65,.32)" strokeWidth=".7" fill="none" />
              </svg>
            </div>
          </div>
        </div>

        <div className={`hint-txt ${opening ? "hide" : ""}`} style={{ display: showInvite ? "none" : undefined }}>
          Tryck för att öppna
        </div>

        {/* ── FULL INVITE ── */}
        <FullInvite show={showInvite} />
      </div>
    </>
  );
}

function FullInvite({ show }: { show: boolean }) {
  const [s, setS] = useState(0);

  useEffect(() => {
    if (!show) return;
    const delays = [100, 700, 1300, 1900, 2500, 3100, 3700, 4200];
    const timers = delays.map((d, i) => setTimeout(() => setS(i + 1), d));
    return () => timers.forEach(clearTimeout);
  }, [show]);

  const vis = (n: number) => s >= n;
  const ci = (n: number, delay = "0s") => ({
    className: `ci ${vis(n) ? "in" : ""}`,
    style: { animationDelay: delay },
  });

  return (
    <div className={`full-invite ${show ? "show" : ""}`}>
      <div className="inv-card">
        {/* Gold hex frame */}
        <div className="inv-frame">
          <svg viewBox="0 0 310 560" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b8932a" stopOpacity=".3" />
                <stop offset="35%" stopColor="#d4af50" stopOpacity=".82" />
                <stop offset="65%" stopColor="#b8932a" stopOpacity=".62" />
                <stop offset="100%" stopColor="#907020" stopOpacity=".38" />
              </linearGradient>
            </defs>
            <path d="M26 1 L284 1 L309 26 L309 534 L284 559 L26 559 L1 534 L1 26 Z" stroke="url(#gf)" strokeWidth=".9" fill="none" />
            <path d="M32 7 L278 7 L303 32 L303 528 L278 553 L32 553 L7 528 L7 32 Z" stroke="url(#gf)" strokeWidth=".4" fill="none" opacity=".36" />
            <line x1="1" y1="165" x2="22" y2="165" stroke="url(#gf)" strokeWidth=".7" opacity=".5" />
            <line x1="288" y1="165" x2="309" y2="165" stroke="url(#gf)" strokeWidth=".7" opacity=".5" />
            <line x1="1" y1="395" x2="22" y2="395" stroke="url(#gf)" strokeWidth=".7" opacity=".5" />
            <line x1="288" y1="395" x2="309" y2="395" stroke="url(#gf)" strokeWidth=".7" opacity=".5" />
          </svg>
        </div>

        {/* Botanical TL */}
        <div className="bot bot-tl">
          <svg viewBox="0 0 170 155" fill="none">
            <path d="M26 150 Q50 108 80 70 Q106 36 144 14" stroke="#1e2e18" strokeWidth="1.8" fill="none" />
            <path d="M16 150 Q42 122 66 88 Q90 54 126 28" stroke="#1e2e18" strokeWidth="1" fill="none" opacity=".45" />
            <path d="M50 118 Q38 100 24 94" stroke="#1e2e18" strokeWidth="1.2" fill="none" />
            <path d="M66 97 Q54 78 42 72" stroke="#1e2e18" strokeWidth="1.1" fill="none" />
            <path d="M82 78 Q94 62 112 56" stroke="#1e2e18" strokeWidth="1.2" fill="none" />
            <path d="M98 60 Q112 44 130 38" stroke="#1e2e18" strokeWidth="1" fill="none" />
            {[
              [22, 92, 16, 8, 150],
              [36, 86, 18, 9, 126],
              [44, 70, 17, 8, 114],
              [56, 65, 20, 10, 98],
              [74, 55, 19, 9, 84],
              [94, 52, 18, 9, 72],
              [110, 44, 16, 8, 58],
              [126, 34, 15, 7.5, 43],
              [140, 20, 13, 6.5, 30],
            ].map(([x, y, rx, ry, a], i) => (
              <g key={i}>
                <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={i % 3 === 0 ? "#1e2e18" : i % 3 === 1 ? "#2d4422" : "#3d5c30"} opacity={0.76 + i * 0.01} transform={`rotate(${a},${x},${y})`} />
                <line x1={x - (rx as number) * 0.65} y1={y} x2={x + (rx as number) * 0.65} y2={y} stroke="rgba(80,130,60,.18)" strokeWidth=".45" transform={`rotate(${a},${x},${y})`} />
              </g>
            ))}
            {[
              [60, 108, 5],
              [46, 102, 4],
              [32, 96, 5],
              [68, 94, 4],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#2d4422" : "#1e2e18"} opacity=".7" />
            ))}
            <path d="M94 42 Q104 28 120 20" stroke="#3d5c30" strokeWidth=".9" fill="none" />
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const t = k / 5,
                x = 94 + t * 26,
                y = 42 - t * 22;
              return (
                <g key={k}>
                  <path d={`M${x} ${y} Q${x - 5} ${y - 6} ${x - 9} ${y - 4}`} stroke="#4d6e38" strokeWidth=".75" fill="none" opacity=".62" />
                  <path d={`M${x} ${y} Q${x + 5} ${y - 6} ${x + 8} ${y - 5}`} stroke="#4d6e38" strokeWidth=".75" fill="none" opacity=".62" />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Botanical BR */}
        <div className="bot bot-br">
          <svg viewBox="0 0 140 130" fill="none">
            <path d="M132 8 Q102 44 72 74 Q46 100 18 128" stroke="#1e2e18" strokeWidth="1.6" fill="none" />
            <path d="M92 50 Q112 60 122 76" stroke="#1e2e18" strokeWidth="1.1" fill="none" />
            <path d="M72 72 Q88 78 92 94" stroke="#1e2e18" strokeWidth="1" fill="none" />
            {[
              [127, 10, 14, 7, 37],
              [113, 28, 15, 7.5, 52],
              [98, 46, 15, 7, 64],
              [82, 60, 15, 7.5, 77],
              [64, 78, 14, 7, 90],
              [48, 96, 13, 6.5, 102],
              [30, 112, 12, 6, 115],
              [114, 68, 11, 5.5, 42],
              [92, 88, 10, 5, 57],
            ].map(([x, y, rx, ry, a], i) => (
              <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={i % 2 ? "#1e2e18" : "#2d4422"} opacity=".72" transform={`rotate(${a},${x},${y})`} />
            ))}
            {[
              [116, 70, 4.5],
              [102, 86, 5],
              [86, 98, 4.5],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#2d4422" opacity=".65" />
            ))}
          </svg>
        </div>

        {/* ── INVITE TEXT ── */}
        <div {...ci(1)} style={{ animationDelay: "0s", marginBottom: "12px" }}>
          <div className="t-mono">M / R</div>
        </div>

        <div className={`gline short mb ${vis(1) ? "open" : ""}`} style={{ transitionDelay: ".1s" }} />

        <div {...ci(2)} style={{ animationDelay: "0s", marginBottom: "0" }}>
          <div className="t-smcap">Varmt välkommen</div>
          <div className="t-smcap2">Till nikah för</div>
        </div>

        <div {...ci(3)} style={{ animationDelay: "0s", marginBottom: "13px" }}>
          <div className="t-name">Mohamed Hassan</div>
          <span className="t-amp">&amp;</span>
          <div className="t-name">Rahma Ali</div>
        </div>

        <div {...ci(4)} style={{ animationDelay: "0s", marginBottom: "13px" }}>
          <div className="t-italic">Fira denna speciella dag med oss</div>
        </div>

        <div className={`gline mb ${vis(4) ? "open" : ""}`} style={{ transitionDelay: ".12s" }} />

        <div {...ci(5)} style={{ animationDelay: "0s" }}>
          <div className="date-row">
            <div className="dr-side">
              <span className="dr-lbl">Månad</span>
              <div className="dr-div" />
              <span className="dr-val">April</span>
            </div>
            <div className="dr-mid">
              <span className="dr-top">Lördag</span>
              <span className="dr-num">25</span>
              <span className="dr-year">2026</span>
            </div>
            <div className="dr-side">
              <span className="dr-lbl">Tid</span>
              <div className="dr-div" />
              <span className="dr-val">13:00</span>
            </div>
          </div>
        </div>

        <div {...ci(6)} style={{ animationDelay: "0s" }}>
          <div className="nikkah-box">
            <div className="nk-title">Nikah · Efter Dhuhr</div>
            <div className="nk-time">Kl 13:00</div>
            <div className="nk-sub">Du är välkomna</div>
          </div>
        </div>

        <div {...ci(7)} style={{ animationDelay: "0s" }}>
          <div className="addr-box">
            <span className="addr-lbl">✦ Plats ✦</span>
            <div className="addr-line">Helsingforsgatan 2</div>
            <div className="addr-line">Akalla</div>
          </div>
        </div>

        <div style={{ height: "32px" }} />

        <div className={`mini-seal ${vis(8) ? "pop" : ""}`}>
          <div className="mini-wax">
            <svg viewBox="0 0 34 34" fill="none" style={{ width: "34px", height: "34px" }}>
              <circle cx="17" cy="17" r="14" stroke="rgba(240,195,80,.38)" strokeWidth=".6" />
              <text x="11" y="15" fontFamily="Georgia" fontSize="6.5" fill="rgba(240,195,80,.8)" fontStyle="italic">
                M
              </text>
              <line x1="11" y1="17" x2="23" y2="17" stroke="rgba(240,195,80,.26)" strokeWidth=".5" />
              <text x="20" y="23" fontFamily="Georgia" fontSize="6.5" fill="rgba(240,195,80,.8)" fontStyle="italic">
                R
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
