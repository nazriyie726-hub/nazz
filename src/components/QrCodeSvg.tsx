import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  label: string;
  className?: string;
}

export function QrCodeSvg({ value, size = 128, label, className = '' }: QrCodeSvgProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setFailed(false);
    QRCode.toString(value, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#171614',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [value]);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center border border-hairline bg-surface p-2 text-center text-xs text-ink-muted ${className}`}
        role="img"
        aria-label={`QR code unavailable for ${label}`}
      >
        QR unavailable
      </div>
    );
  }

  if (!svgMarkup) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`border border-hairline bg-stone-wash/60 ${className}`}
        aria-hidden="true"
      />
    );
  }

  // Safely render generated QR SVG markup via data URI inside an <img> tag (zero raw HTML injection).
  const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

  return (
    <img
      src={dataUri}
      width={size}
      height={size}
      alt={`QR code linking to ${label}`}
      className={`block bg-white ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
