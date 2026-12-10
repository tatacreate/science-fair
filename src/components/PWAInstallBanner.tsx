import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, CheckCircle2, QrCode, X } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isOfflineReady, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // If already running as an installed standalone PWA, hide install button
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop native install trigger
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-2 text-xs font-extrabold text-slate-950 transition cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_14px_rgba(16,185,129,0.4)]"
        title="Install HelioMed on your device so it opens offline anytime"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install Offline App</span>
      </button>
    );
  }

  // iOS Safari or browsers before prompt fires: provide Offline & QR Save Guide modal
  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuideModal(true)}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
          isOfflineReady
            ? 'bg-emerald-950/70 hover:bg-emerald-900/80 border-emerald-400/70 text-emerald-200'
            : 'bg-slate-800 hover:bg-slate-700 border-cyan-400/60 text-cyan-200'
        }`}
        title="Check offline QR cache status & install instructions"
      >
        {isIOS ? (
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
        )}
        <span>
          {isIOS
            ? 'Save Offline / iOS'
            : isOfflineReady
            ? 'Offline Cached'
            : 'Offline Ready'}
        </span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-slate-900 border-2 border-cyan-400 p-5 shadow-2xl space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500 text-slate-950">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Offline &amp; QR Code Ready
                  </h3>
                  <p className="text-xs text-emerald-300 font-semibold">
                    {isOfflineReady
                      ? 'App files are cached locally on this device'
                      : 'Preparing offline browser cache...'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-600 cursor-pointer"
                aria-label="Close offline guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-200 leading-relaxed">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-700 space-y-1">
                <div className="font-bold text-cyan-300">How Offline QR Opening Works:</div>
                <p>
                  1. Open this HelioMed link <strong>once while connected</strong> (or tap Install / Add to Home Screen).
                </p>
                <p>
                  2. HelioMed saves all pages, the 3D scanner, check-ins, and emergency guides right onto the device.
                </p>
                <p>
                  3. After that, scanning the QR code—or tapping the Home Screen icon—opens HelioMed <strong>even with Wi-Fi and cellular data turned off</strong>.
                </p>
              </div>

              {isIOS ? (
                <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/50 space-y-1">
                  <div className="font-bold text-white">iPhone / iPad (Safari):</div>
                  <p>
                    Tap the <strong>Share</strong> icon in Safari toolbar, scroll down, and tap{' '}
                    <strong>Add to Home Screen</strong>.
                  </p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/50 space-y-1">
                  <div className="font-bold text-white">Android / Chrome / Edge:</div>
                  <p>
                    Open your browser menu (&vellip;) and choose{' '}
                    <strong>Install app</strong> or <strong>Add to Home screen</strong> so HelioMed launches as an offline app anytime.
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-400 border-2 border-slate-950 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-xl">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Offline Mode — Running From Device Cache</span>
    </div>
  );
};
