import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, ShieldCheck, RotateCcw } from 'lucide-react';
import { measureFace, isFrontal, averageMeasures, classifyFace } from '../../utils/faceShape';

const BASE = `${process.env.PUBLIC_URL || ''}/mediapipe`;
const SAMPLES = 10;

/** Load MediaPipe only when someone asks for the camera; GPU first, CPU if that fails. */
const createLandmarker = async () => {
  const { FilesetResolver, FaceLandmarker } = await import('@mediapipe/tasks-vision');
  const fileset = await FilesetResolver.forVisionTasks(`${BASE}/wasm`);
  const options = (delegate) => ({
    baseOptions: { modelAssetPath: `${BASE}/face_landmarker.task`, delegate },
    runningMode: 'VIDEO',
    numFaces: 1,
  });
  try {
    return await FaceLandmarker.createFromOptions(fileset, options('GPU'));
  } catch {
    return FaceLandmarker.createFromOptions(fileset, options('CPU'));
  }
};

const ERRORS = {
  denied: {
    tr: 'Kamera izni verilmedi. Tarayıcı ayarlarından izin verebilir ya da yüz şeklinizi kendiniz seçebilirsiniz.',
    en: 'Camera access was not allowed. You can allow it in your browser settings, or pick your face shape yourself.',
  },
  nocamera: {
    tr: 'Bu cihazda kullanılabilir bir kamera bulamadık. Yüz şeklinizi kendiniz seçebilirsiniz.',
    en: 'We could not find a camera on this device. You can pick your face shape yourself.',
  },
  load: {
    tr: 'Yüz analizi yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin ya da yüz şeklinizi kendiniz seçin.',
    en: 'The face analysis could not load. Check your connection and try again, or pick your face shape yourself.',
  },
  noface: {
    tr: 'Yüzünüzü net göremedik. Işığa dönük, kameraya düz bakarak tekrar deneyin.',
    en: 'We could not see your face clearly. Face the light, look straight at the camera and try again.',
  },
};

/**
 * Camera step: consent, live preview with a face guide, then about a second of samples.
 * Nothing leaves the device; the stream stops as soon as the estimate is made.
 */
const FaceCamera = ({ isEn, onResult, onCancel }) => {
  const [status, setStatus] = useState('consent'); // consent | loading | live | analyzing | error
  const [error, setError] = useState(null);
  const [hint, setHint] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);
  const rafRef = useRef(0);
  const samplesRef = useRef([]);
  const modeRef = useRef('preview');
  const lastRef = useRef(-1);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    landmarkerRef.current?.close();
    landmarkerRef.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const fail = useCallback(
    (code) => {
      stop();
      setError(code);
      setStatus('error');
    },
    [stop]
  );

  const finish = useCallback(() => {
    const samples = samplesRef.current;
    const video = videoRef.current;
    stop();
    if (video) video.srcObject = null;
    onResult(classifyFace(averageMeasures(samples)));
  }, [onResult, stop]);

  const loop = useCallback(() => {
    const video = videoRef.current;
    const landmarker = landmarkerRef.current;
    if (!video || !landmarker) return;
    const now = performance.now();
    // About ten checks a second is plenty and keeps phones cool.
    if (video.readyState >= 2 && now - lastRef.current > 90) {
      lastRef.current = now;
      const res = landmarker.detectForVideo(video, now);
      const face = res.faceLandmarks?.[0];
      const m = face ? measureFace(face, video.videoWidth, video.videoHeight) : null;
      let msg;
      if (!m) msg = isEn ? 'Looking for your face…' : 'Yüzünüzü arıyoruz…';
      else if (!isFrontal(m)) msg = isEn ? 'Turn to face the camera straight on.' : 'Kameraya tam karşıdan bakın.';
      else msg = isEn ? 'Good, hold still.' : 'Güzel, böyle kalın.';
      setHint(msg);

      if (modeRef.current === 'sampling' && isFrontal(m)) {
        samplesRef.current.push(m);
        if (samplesRef.current.length >= SAMPLES) {
          finish();
          return;
        }
      }
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [finish, isEn]);

  const start = async () => {
    setError(null);
    setStatus('loading');
    if (!navigator.mediaDevices?.getUserMedia) return fail('nocamera');
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
    } catch (e) {
      return fail(e?.name === 'NotAllowedError' || e?.name === 'SecurityError' ? 'denied' : 'nocamera');
    }
    try {
      landmarkerRef.current = await createLandmarker();
    } catch {
      return fail('load');
    }
    const video = videoRef.current;
    video.srcObject = streamRef.current;
    await video.play().catch(() => {});
    modeRef.current = 'preview';
    setStatus('live');
    rafRef.current = requestAnimationFrame(loop);
  };

  const analyze = () => {
    samplesRef.current = [];
    modeRef.current = 'sampling';
    setStatus('analyzing');
    // If a good frontal view never comes, stop after a few seconds rather than spin.
    setTimeout(() => {
      if (modeRef.current === 'sampling' && landmarkerRef.current) {
        if (samplesRef.current.length >= 3) finish();
        else fail('noface');
      }
    }, 5000);
  };

  const live = status === 'live' || status === 'analyzing';

  return (
    <div>
      <h2 className="stamp text-[1.375rem] sm:text-[1.625rem] text-shell">
        {isEn ? 'Find your face shape with the camera' : 'Yüz şeklinizi kamerayla bulalım'}
      </h2>

      {status === 'consent' && (
        <div className="mt-5 max-w-[58ch]">
          <p className="flex gap-3 text-ink">
            <ShieldCheck className="w-6 h-6 shrink-0 text-leaf" aria-hidden="true" />
            <span>
              {isEn
                ? 'The analysis runs only in your browser. Your image is not recorded and is not sent anywhere; the camera turns off as soon as the estimate is ready.'
                : 'Analiz yalnızca tarayıcınızda yapılır. Görüntünüz kaydedilmez, hiçbir yere gönderilmez; tahmin hazır olunca kamera kapanır.'}
            </span>
          </p>
          <p className="mt-3 text-ink-soft">
            {isEn
              ? 'For a better estimate: pull your hair back from your face, face the light and look straight at the camera. The first load is about 4 MB.'
              : 'Daha iyi bir tahmin için saçınızı yüzünüzden çekin, ışığa dönün ve kameraya düz bakın. İlk yükleme yaklaşık 4 MB tutar.'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={start} className="btn btn-shell">
              <Camera className="w-5 h-5" aria-hidden="true" />
              {isEn ? 'Turn on camera' : 'Kamerayı aç'}
            </button>
            <button type="button" onClick={onCancel} className="btn btn-line text-shell">
              {isEn ? "I'll choose myself" : 'Kendim seçeyim'}
            </button>
          </div>
        </div>
      )}

      {(status === 'loading' || live) && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start">
          <div className="relative aspect-[3/4] w-full max-w-[26rem] rounded-[28px] overflow-hidden bg-shell-deep">
            <video ref={videoRef} playsInline muted className="absolute inset-0 w-full h-full object-cover -scale-x-100" />
            {/* face guide */}
            <svg viewBox="0 0 300 400" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <ellipse cx="150" cy="190" rx="98" ry="132" fill="none" stroke="#E9EFE6" strokeOpacity="0.85" strokeWidth="3" strokeDasharray="10 8" />
            </svg>
            {status === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center text-foil text-center px-6">
                {isEn ? 'Preparing the camera and the face analysis…' : 'Kamera ve yüz analizi hazırlanıyor…'}
              </div>
            )}
          </div>
          <div>
            <p className="font-bold text-ink min-h-[1.5rem]" aria-live="polite">
              {status === 'analyzing' ? (isEn ? 'Measuring… hold still.' : 'Ölçülüyor… kıpırdamayın.') : hint}
            </p>
            <p className="mt-2 text-ink-soft max-w-[44ch]">
              {isEn ? 'Fit your face inside the dashed outline.' : 'Yüzünüzü kesik çizgili çerçevenin içine yerleştirin.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={analyze} className="btn btn-shell" disabled={status !== 'live'}>
                {isEn ? 'Analyse' : 'Analiz et'}
              </button>
              <button
                type="button"
                onClick={() => {
                  stop();
                  onCancel();
                }}
                className="btn btn-line text-shell"
              >
                {isEn ? 'Cancel' : 'Vazgeç'}
              </button>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-5 max-w-[58ch]" role="alert">
          <p className="text-ink">{ERRORS[error][isEn ? 'en' : 'tr']}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {error !== 'nocamera' && (
              <button type="button" onClick={start} className="btn btn-shell">
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                {isEn ? 'Try again' : 'Tekrar dene'}
              </button>
            )}
            <button type="button" onClick={onCancel} className="btn btn-line text-shell">
              {isEn ? "I'll choose myself" : 'Kendim seçeyim'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FaceCamera;
