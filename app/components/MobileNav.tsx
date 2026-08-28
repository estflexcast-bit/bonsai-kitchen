'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';

const navLinks = [
  { href: "/",       label: "ホーム"   },
  { href: "/menu",   label: "メニュー" },
  { href: "/news",   label: "お知らせ" },
  { href: "/access", label: "店舗情報" },
  { href: "/order",  label: "ご注文"   },
];

export default function MobileNav() {
  const [open, setOpen]       = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  /* ── ドロワー本体を <body> 直下にポータルで描画 ── */
  const drawer = mounted ? createPortal(
    <>
      {/* オーバーレイ */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
          backgroundColor: 'rgba(26,18,8,0.35)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.25s ease',
        }}
      />

      {/* ドロワー */}
      <div
        style={{
          position: 'fixed',
          top: '3.625rem',
          left: 0,
          right: 0,
          zIndex: 9999,
          maxHeight: open ? '32rem' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
          backgroundColor: '#FFFFFF',
          borderBottom: open ? '2px solid #C8C0B4' : 'none',
          boxShadow: open ? '0 12px 32px rgba(26,18,8,0.22)' : 'none',
        }}
      >
        {/* 上部の朱帯 */}
        <div style={{ height: '3px', background: '#8B1A1A' }} />

        <nav>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.15rem 1.75rem',
                borderBottom: '1px solid #E8E4DE',
                fontFamily: "'Noto Serif JP', serif",
                fontSize: '1.05rem',
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: '#1A1208',
                backgroundColor: '#FFFFFF',
                textDecoration: 'none',
              }}
            >
              {l.label}
              <span style={{ color: '#8B1A1A', fontSize: '1rem' }}>›</span>
            </Link>
          ))}

          {/* LINE注文ボタン */}
          <div style={{ padding: '1rem 1.5rem', backgroundColor: '#FFFFFF' }}>
            <Link
              href="/order"
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                padding: '1rem',
                backgroundColor: '#06C755',
                color: '#fff',
                fontFamily: "'Noto Serif JP', serif",
                fontSize: '0.95rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textDecoration: 'none',
              }}
            >
              LINEで注文する
            </Link>
          </div>
        </nav>
      </div>
    </>,
    document.body
  ) : null;

  return (
    <>
      {/* ── ハンバーガーボタン（ヘッダー内） ── */}
      <button
        className="md:hidden flex flex-col justify-center gap-[6px] w-10 h-10"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        style={{ position: 'relative', zIndex: 51 }}
      >
        <span style={{
          display: 'block', width: '1.5rem', height: '2px', margin: '0 auto',
          backgroundColor: '#1A1208',
          transition: 'transform 0.25s ease',
          transform: open ? 'translateY(8px) rotate(45deg)' : 'none',
        }} />
        <span style={{
          display: 'block', width: '1.5rem', height: '2px', margin: '0 auto',
          backgroundColor: '#1A1208',
          transition: 'opacity 0.25s ease',
          opacity: open ? 0 : 1,
        }} />
        <span style={{
          display: 'block', width: '1.5rem', height: '2px', margin: '0 auto',
          backgroundColor: '#1A1208',
          transition: 'transform 0.25s ease',
          transform: open ? 'translateY(-8px) rotate(-45deg)' : 'none',
        }} />
      </button>

      {drawer}
    </>
  );
}
