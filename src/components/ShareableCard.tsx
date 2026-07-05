"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

/**
 * Wraps any card (ResultCard, CompareCard) with export-to-PNG + share
 * controls. Card itself stays a static, non-interactive image target per
 * PERSONALITY_TYPES.md §1 ("a static image, not a mini web page").
 */
export function ShareableCard({
  children,
  fileName,
  shareTitle,
  shareText,
  shareUrl,
}: {
  children: React.ReactNode;
  fileName: string;
  shareTitle: string;
  shareText: string;
  shareUrl: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exportError, setExportError] = useState(false);

  async function generatePng(): Promise<string | null> {
    if (!ref.current) return null;
    // Two passes: fonts/layout can shift slightly on first paint under some browsers.
    await toPng(ref.current, { pixelRatio: 2, cacheBust: true });
    return toPng(ref.current, { pixelRatio: 2, cacheBust: true });
  }

  // html-to-image's toPng() waits on a requestAnimationFrame internally, which
  // can stall indefinitely (e.g. a backgrounded tab, a throttled in-app
  // webview) and never resolve or reject. Without a hard timeout, `busy`
  // would stay true forever with no recovery path but a full page reload.
  async function generatePngWithTimeout(): Promise<string | null> {
    return Promise.race([
      generatePng(),
      new Promise<string | null>((_, reject) =>
        setTimeout(() => reject(new Error("Image export timed out")), 8000)
      ),
    ]);
  }

  async function handleDownload() {
    setBusy(true);
    setExportError(false);
    try {
      const dataUrl = await generatePngWithTimeout();
      if (!dataUrl) return;
      const link = document.createElement("a");
      link.download = `${fileName}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Card export failed", err);
      setExportError(true);
    } finally {
      setBusy(false);
    }
  }

  async function handleShare() {
    setBusy(true);
    setExportError(false);
    try {
      const dataUrl = await generatePngWithTimeout();
      if (dataUrl && navigator.share && navigator.canShare) {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], `${fileName}.png`, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: shareTitle, text: shareText, files: [file] });
          return;
        }
      }
      if (navigator.share) {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // AbortError from user cancelling share sheet — not an error worth logging.
      if (err instanceof DOMException && err.name === "AbortError") {
        // no-op: user dismissed the native share sheet
      } else {
        console.error("Share failed", err);
        setExportError(true);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCopyLink() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div ref={ref} className="w-full max-w-sm">
        {children}
      </div>
      <div className="flex w-full max-w-sm flex-wrap items-center justify-center gap-2.5">
        <button
          onClick={handleShare}
          disabled={busy}
          className="flex-1 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-white/90 disabled:opacity-50"
        >
          {busy ? "Preparing…" : "Share"}
        </button>
        <button
          onClick={handleDownload}
          disabled={busy}
          className="flex-1 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 disabled:opacity-50"
        >
          Save image
        </button>
        <button
          onClick={handleCopyLink}
          className="flex-1 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
        >
          {copied ? "Link copied!" : "Copy link"}
        </button>
      </div>
      {exportError && (
        <p className="text-sm text-red-400">
          Image export took too long. Try again, or use &quot;Copy link&quot; instead.
        </p>
      )}
    </div>
  );
}
