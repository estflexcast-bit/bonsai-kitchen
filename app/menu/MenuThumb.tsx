"use client";

import { useEffect, useState } from "react";

type Props = {
  img?: string;      // /menu/<slug>.jpg のスラッグ
  name: string;
  mystery?: boolean; // 画像の上に「？」（日替わり弁当）
};

// メニューのサムネイル。画像は商品全体を中央表示（contain）。
// クリックで拡大（ライトボックス）。画像が無い品は 🍱 プレースホルダ（クリック不可）。
export default function MenuThumb({ img, name, mystery }: Props) {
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
          <div className="w-full h-full flex items-center justify-center" style={{ fontSize: "1.5rem", opacity: 0.4 }}>
            🍱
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

      {/* ライトボックス（拡大表示） */}
      {open && src && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 flex items-center justify-center p-6"
          style={{ zIndex: 100, backgroundColor: "rgba(26,18,8,0.85)", backdropFilter: "blur(2px)" }}
          role="dialog"
          aria-modal="true"
          aria-label={`${name}の写真`}
        >
          <div className="relative" style={{ maxWidth: "min(92vw, 720px)", maxHeight: "86vh" }} onClick={(e) => e.stopPropagation()}>
            <img
              src={src}
              alt={name}
              style={{ maxWidth: "min(92vw, 720px)", maxHeight: "80vh", width: "auto", height: "auto", objectFit: "contain", display: "block", margin: "0 auto", borderRadius: "4px", boxShadow: "0 12px 48px rgba(0,0,0,0.55)" }}
            />
            {mystery && (
              <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(26,18,8,0.6)", borderRadius: "4px" }}>
                <span style={{ color: "#F4F0E8", fontSize: "clamp(3rem, 14vw, 6rem)", fontWeight: 700, fontFamily: "'Noto Serif JP', serif", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
                  ？
                </span>
              </div>
            )}
            <p className="text-center" style={{ marginTop: "0.9rem", color: "#F4F0E8", fontSize: "0.9rem", fontFamily: "'Noto Serif JP', serif", letterSpacing: "0.1em" }}>
              {name}
            </p>
            <button
              onClick={() => setOpen(false)}
              aria-label="閉じる"
              style={{ position: "absolute", top: "-2.8rem", right: "0", color: "#F4F0E8", fontSize: "1.8rem", lineHeight: 1, background: "none", border: "none", cursor: "pointer", padding: "0.2rem 0.5rem" }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
