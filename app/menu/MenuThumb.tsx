"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  img?: string;      // /menu/<slug>.jpg のスラッグ
  name: string;
  price?: string;    // 拡大時に商品名の横へ表示
  from?: boolean;    // 「〜」表記
  mystery?: boolean; // 画像の上に「？」（日替わり弁当）
};

// メニューのサムネイル。画像は商品全体を中央表示（contain）。
// クリックで拡大（ライトボックス）。画像が無い品は 🍱 プレースホルダ（クリック不可）。
export default function MenuThumb({ img, name, price, from, mystery }: Props) {
  const [open, setOpen] = useState(false);
  const src = img ? `/menu/${img}.jpg` : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {/* サムネイル */}
      <div
        className="shrink-0 relative overflow-hidden"
        style={{
          width: "3.6rem",
          height: "3.6rem",
          borderRadius: "3px",
          border: "1px solid #DDD8D0",
          backgroundColor: src ? "#fff" : "#F4F0E8",
          cursor: src ? "zoom-in" : "default",
        }}
        onClick={() => { if (src) setOpen(true); }}
        role={src ? "button" : undefined}
        tabIndex={src ? 0 : undefined}
        aria-label={src ? `${name}の写真を拡大表示` : undefined}
        onKeyDown={(e) => { if (src && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setOpen(true); } }}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ padding: "0.45rem" }}>
            {/* 写真が無い品はロゴを薄く暗めに表示（タップ不可） */}
            <img
              src="/logo.png"
              alt={name}
              aria-hidden="true"
              style={{ width: "100%", height: "100%", objectFit: "contain", opacity: 0.28, filter: "grayscale(0.3) brightness(0.8)" }}
            />
          </div>
        )}
        {mystery && src && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(26,18,8,0.6)" }}>
            <span style={{ color: "#F4F0E8", fontSize: "1.7rem", fontWeight: 700, lineHeight: 1, fontFamily: "'Noto Serif JP', serif", textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>
              ？
            </span>
          </div>
        )}
      </div>

      {/* ライトボックス（拡大表示）— Portalでbody直下に描画し、画面中央へ固定（PC/スマホ共通） */}
      {open && src && createPortal(
        <div
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${name}の写真`}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            backgroundColor: "rgba(26,18,8,0.85)",
            backdropFilter: "blur(2px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "clamp(1rem, 4vw, 2.5rem)",
            boxSizing: "border-box",
          }}
        >
          {/* 閉じるボタン（画面右上に固定） */}
          <button
            onClick={(e) => { e.stopPropagation(); setOpen(false); }}
            aria-label="閉じる"
            style={{
              position: "fixed",
              top: "0.9rem",
              right: "1rem",
              color: "#F4F0E8",
              fontSize: "2rem",
              lineHeight: 1,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.2rem 0.6rem",
              zIndex: 101,
            }}
          >
            ×
          </button>

          {/* 画像（比率維持・画面内に収まる） */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", display: "flex", maxWidth: "min(94vw, 760px)", maxHeight: "76vh" }}
          >
            <img
              src={src}
              alt={name}
              style={{
                maxWidth: "min(94vw, 760px)",
                maxHeight: "76vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                display: "block",
                borderRadius: "4px",
                boxShadow: "0 12px 48px rgba(0,0,0,0.55)",
              }}
            />
            {mystery && (
              <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(26,18,8,0.6)", borderRadius: "4px" }}>
                <span style={{ color: "#F4F0E8", fontSize: "clamp(3rem, 14vw, 6rem)", fontWeight: 700, fontFamily: "'Noto Serif JP', serif", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
                  ？
                </span>
              </div>
            )}
          </div>

          {/* キャプション：商品名 ＋ 金額 */}
          <p
            onClick={(e) => e.stopPropagation()}
            style={{ margin: 0, textAlign: "center", color: "#F4F0E8", fontFamily: "'Noto Serif JP', serif" }}
          >
            <span style={{ fontSize: "1rem", letterSpacing: "0.08em" }}>{name}</span>
            {price && (
              <span style={{ marginLeft: "1rem", fontSize: "1rem", fontWeight: 700 }}>
                ¥{price}{from ? "〜" : ""}
                <span style={{ fontSize: "0.72rem", fontWeight: 400, marginLeft: "0.2rem", opacity: 0.85 }}>（税込）</span>
              </span>
            )}
          </p>
        </div>,
        document.body
      )}
    </>
  );
}
