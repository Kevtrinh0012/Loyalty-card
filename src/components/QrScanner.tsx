"use client";
/**
 * Uses the phone/tablet camera to read the QR code on a customer's card.
 * When it finds one, it fills the hidden form field and submits the form.
 */
import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";

type Labels = { start: string; stop: string; help: string; error: string };

export default function QrScanner({ formId, labels }: { formId: string; labels: Labels }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState(false);

  function stop() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setOn(false);
  }

  async function start() {
    setError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setOn(true);
    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    if (!on) return;
    const video = videoRef.current!;
    video.srcObject = streamRef.current;
    video.play().catch(() => {});
    let raf = 0;

    const tick = () => {
      const canvas = canvasRef.current;
      if (canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(video, 0, 0);
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const found = jsQR(img.data, img.width, img.height);
        if (found?.data) {
          const form = document.getElementById(formId) as HTMLFormElement | null;
          const input = form?.querySelector<HTMLInputElement>("input[name=code]");
          if (form && input) {
            input.value = found.data;
            stop();
            form.requestSubmit();
            return;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, formId]);

  useEffect(() => stop, []);

  return (
    <div className="scanner">
      {on ? (
        <>
          <video ref={videoRef} playsInline muted className="scanner-video" />
          <canvas ref={canvasRef} hidden />
          <p className="muted small">{labels.help}</p>
          <button type="button" className="btn secondary" onClick={stop}>
            {labels.stop}
          </button>
        </>
      ) : (
        <button type="button" className="btn big" onClick={start}>
          📷 {labels.start}
        </button>
      )}
      {error && <p className="alert warn">{labels.error}</p>}
    </div>
  );
}
