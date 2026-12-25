/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Asset base URLs
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export function higgsImageUrl(filename: string): string {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + filename)}&w=2400&q=85`;
}

export const SCENE_FILES = [
  'hf_20261213_152412_901ef06a-c597-4535-8085-8ac8a08beb68.png', // 0 Hero
  'hf_20261213_152503_26bcfbd7-42a8-4f87-86dd-382db13582c7.png', // 1 Entrance
  'hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png', // 2 Lobby
  'hf_20261213_152505_d2b56638-548d-4a55-8c4b-aac2d9bdf57e.png', // 3 Facade L32
  'hf_20261213_155001_c4056915-14ea-4636-9e7e-05c4fbf296a9.png', // 4 Penthouse L48
  'hf_20261213_152652_cbe78d90-364b-4c1e-869a-817819435823.png', // 5 Rooftop
  'hf_20261213_152510_24a549a4-c8ef-4000-88b8-059e24f5d0ed.png'  // 6 Night finale
];

export const FLIGHT_FILES = [
  'hf_20261213_161927_b2a810dd-1463-4edd-bed7-b5499cc5327b.mp4', // c=0: 0 -> 1
  'hf_20261213_161930_d5746f74-e791-4735-910d-44fa2992512e.mp4', // c=1: 1 -> 2
  'hf_20261213_161933_f4aacb64-d042-490f-bf60-94f1864eed2a.mp4', // c=2: 2 -> 3
  'hf_20261213_161937_40a0f2b6-9401-430f-86c1-5dffd58d9c66.mp4', // c=3: 3 -> 4
  'hf_20261213_161940_0dd76633-2a94-49d9-abfc-fe0b5823d9f6.mp4'  // c=4: 4 -> 5
];

export const FLIGHT_SPANS: [number, number][] = [
  [1.2, 2.3],
  [2.45, 3.7],
  [4.3, 5.75],
  [6.45, 7.5],
  [8.0, 8.7]
];

export const IMG_AR = 2688 / 1520;

// [t, opacity, scale, panX, panY]
export const SCENE_KEYS: [number, number, number, number, number][][] = [
  // k = 0
  [
    [0, 1, 1, 0, 0],
    [1.2, 1, 1.0, 0, 0],
    [1.8, 1, 1.38, 0, -0.19],
    [2.05, 0, 1.5, 0, -0.25]
  ],
  // k = 1
  [
    [1.7, 0, 1.22, 0, 0.1],
    [2.05, 1, 1.1, 0, -0.02],
    [2.6, 1, 1.3, 0, -0.066],
    [3.2, 1, 1.8, 0, -0.40],
    [3.45, 0, 2.1, 0, -0.46]
  ],
  // k = 2
  [
    [3.15, 0, 1.0, 0, 0],
    [3.45, 1, 1.03, 0, 0],
    [4.3, 1, 1.12, 0, 0],
    [4.68, 0, 1.45, 0, 0.22]
  ],
  // k = 3
  [
    [4.45, 0, 1.4, 0, -0.2],
    [4.78, 1, 1.3, 0, -0.15],
    [5.9, 1, 1.04, 0, 0],
    [6.6, 1, 1.08, 0, 0],
    [7.0, 0, 1.12, 0, 0]
  ],
  // k = 4
  [
    [6.45, 0, 1.06, 0, 0],
    [7.0, 1, 1.08, 0, 0],
    [8.0, 1, 1.14, 0, 0],
    [8.5, 0, 1.45, 0, 0.22]
  ],
  // k = 5
  [
    [8.2, 0, 1.45, 0, -0.22],
    [8.55, 1, 1.25, 0, -0.12],
    [9.0, 1, 1.05, 0, 0],
    [9.3, 0, 1.06, 0, 0]
  ],
  // k = 6
  [
    [9.0, 0, 1.1, 0, 0],
    [9.3, 1, 1.05, 0, 0],
    [10, 1, 1.0, 0, 0]
  ]
];

export function ease(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export function clamp(v: number, min = 0, max = 1): number {
  return Math.min(Math.max(v, min), max);
}

// Rolling slot helper
export class RollerSlot {
  container: HTMLElement;
  currentText: string = '';
  isSmall: boolean;

  constructor(container: HTMLElement, isSmall = false) {
    this.container = container;
    this.isSmall = isSmall;
  }

  set(text: string, direction: number = 1, forceSmall: boolean = false) {
    if (this.currentText === text) return;
    const oldText = this.currentText;
    this.currentText = text;

    if (!oldText) {
      this.container.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = text;
      if (forceSmall || this.isSmall) span.classList.add('small');
      span.style.transform = 'none';
      span.style.opacity = '1';
      this.container.appendChild(span);
      return;
    }

    const oldSpan = this.container.firstElementChild as HTMLElement | null;
    const newSpan = document.createElement('span');
    newSpan.textContent = text;
    if (forceSmall || this.isSmall) newSpan.classList.add('small');

    const startY = direction >= 0 ? '100%' : '-100%';
    const exitY = direction >= 0 ? '-100%' : '100%';

    newSpan.style.transform = `translateY(${startY})`;
    newSpan.style.opacity = '0';
    this.container.appendChild(newSpan);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        newSpan.style.transform = 'none';
        newSpan.style.opacity = '1';
        if (oldSpan) {
          oldSpan.style.transform = `translateY(${exitY})`;
          oldSpan.style.opacity = '0';
        }
      });
    });

    if (oldSpan) {
      setTimeout(() => {
        if (oldSpan.parentNode === this.container) {
          this.container.removeChild(oldSpan);
        }
      }, 350);
    }
  }
}

// Master init function
export function initHaldenPeaks() {
  const stageEl = document.getElementById('stage');
  const scrollerEl = document.getElementById('scroller');
  const heroEl = document.querySelector('.hero') as HTMLElement;
  const dotsEl = document.querySelector('.dots') as HTMLElement;
  const exploreEl = document.querySelector('a.explore') as HTMLElement;
  const flightCanvas = document.getElementById('flight') as HTMLCanvasElement;
  const traceEl = document.getElementById('trace') as HTMLElement;
  const railLabEl = document.getElementById('railLab') as HTMLElement;
  const statEl = document.getElementById('stat') as HTMLElement;
  const counterEl = document.getElementById('counter') as HTMLElement;
  const cSmEl = document.getElementById('cSm') as HTMLElement;
  const cWordEl = document.getElementById('cWord') as HTMLElement;
  const cNumEl = document.getElementById('cNum') as HTMLElement;
  const infoEl = document.getElementById('info') as HTMLElement;
  const infoTEl = document.getElementById('infoT') as HTMLElement;
  const dashesEl = document.getElementById('dashes') as HTMLElement;
  const resiEl = document.getElementById('resi') as HTMLElement;
  const tlEl = document.getElementById('tl') as HTMLElement;
  const scrubEl = document.getElementById('scrub') as HTMLElement;
  const nowEl = document.getElementById('now') as HTMLElement;
  const finaleEl = document.getElementById('finale') as HTMLElement;

  if (!stageEl || !flightCanvas) return;

  const ctx = flightCanvas.getContext('2d');
  const layerEls = Array.from(document.querySelectorAll('.layer')) as HTMLElement[];
  const tagEls = Array.from(document.querySelectorAll('.tag')) as HTMLElement[];
  const dashBars = dashesEl ? Array.from(dashesEl.querySelectorAll('i')) : [];

  const rollerSmall = cSmEl ? new RollerSlot(cSmEl) : null;
  const rollerNum = cNumEl ? new RollerSlot(cNumEl) : null;
  const rollerRail = railLabEl ? new RollerSlot(railLabEl) : null;

  let W = window.innerWidth;
  let H = window.innerHeight;
  let iw = W;
  let ih = H;

  function updateCoverSize() {
    W = window.innerWidth;
    H = window.innerHeight;
    if (W / H > IMG_AR) {
      iw = Math.ceil(W);
      ih = Math.ceil(W / IMG_AR);
    } else {
      ih = Math.ceil(H);
      iw = Math.ceil(H * IMG_AR);
    }
    stageEl!.style.setProperty('--iw', `${iw}px`);
    stageEl!.style.setProperty('--ih', `${ih}px`);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (flightCanvas.width !== Math.ceil(W * dpr) || flightCanvas.height !== Math.ceil(H * dpr)) {
      flightCanvas.width = Math.ceil(W * dpr);
      flightCanvas.height = Math.ceil(H * dpr);
      flightCanvas.style.width = `${W}px`;
      flightCanvas.style.height = `${H}px`;
    }
  }

  window.addEventListener('resize', updateCoverSize, { passive: true });
  updateCoverSize();

  // Ride timeline state
  let cur = 0;
  let target = 0;
  let lastCur = 0;
  let introAt = performance.now();
  let isReady = false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Stored transform/opacity values for layers: [opacity, scale, panX, panY]
  const layerState: { op: number; sc: number; px: number; py: number }[] = SCENE_KEYS.map(() => ({
    op: 0,
    sc: 1,
    px: 0,
    py: 0
  }));

  // Video Frame LRU & decodes
  const isSmallScreen = Math.min(W, H) < 820;
  const MAX_LRU = isSmallScreen ? 40 : 70;
  const lru = new Map<string, ImageBitmap>();
  const clipBlobs: Blob[][] = [[], [], [], [], []];
  let decodesInFlight = 0;
  let lastDrawnBitmap: ImageBitmap | null = null;
  let flightCanvasOpacity = 0;
  let flightOn = false;

  // Setup worker for video decoding
  const workerCode = `
    const CDN = '${CDN}';
    const clipFiles = ${JSON.stringify(FLIGHT_FILES)};
    let targetW = 1600;
    let targetH = 900;
    let isSmall = false;

    let encoderWorkers = [];
    let nextWorkerIdx = 0;
    let fallbackCanvas = null;
    let fallbackCtx = null;

    const encoderCode = \`
      let canvas = null;
      let ctx = null;
      self.onmessage = async (e) => {
        const { bitmap, clip, frameIndex, width, height } = e.data;
        try {
          if (!canvas || canvas.width !== width || canvas.height !== height) {
            canvas = new OffscreenCanvas(width, height);
            ctx = canvas.getContext('2d');
          }
          ctx.drawImage(bitmap, 0, 0, width, height);
          bitmap.close();
          const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.88 });
          self.postMessage({ clip, frameIndex, blob });
        } catch (err) {
          try { bitmap.close(); } catch(e) {}
        }
      };
    \`;

    try {
      const encUrl = URL.createObjectURL(new Blob([encoderCode], { type: 'application/javascript' }));
      for (let i = 0; i < 3; i++) {
        const w = new Worker(encUrl);
        w.onmessage = (e) => {
          self.postMessage({ type: 'frame', ...e.data });
        };
        encoderWorkers.push(w);
      }
    } catch (e) {
      encoderWorkers = [];
    }

    async function encodeFrame(bitmap, clip, frameIndex) {
      if (encoderWorkers.length > 0) {
        const w = encoderWorkers[nextWorkerIdx % encoderWorkers.length];
        nextWorkerIdx++;
        w.postMessage({ bitmap, clip, frameIndex, width: targetW, height: targetH }, [bitmap]);
      } else {
        if (!fallbackCanvas || fallbackCanvas.width !== targetW || fallbackCanvas.height !== targetH) {
          fallbackCanvas = new OffscreenCanvas(targetW, targetH);
          fallbackCtx = fallbackCanvas.getContext('2d');
        }
        fallbackCtx.drawImage(bitmap, 0, 0, targetW, targetH);
        bitmap.close();
        const blob = await fallbackCanvas.convertToBlob({ type: 'image/jpeg', quality: 0.88 });
        self.postMessage({ type: 'frame', clip, frameIndex, blob });
      }
    }

    let mp4boxLoaded = false;
    try {
      importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js');
      mp4boxLoaded = typeof MP4Box !== 'undefined';
    } catch (e) {
      mp4boxLoaded = false;
    }

    async function decodeClip(clipIdx) {
      return new Promise(async (resolve) => {
        try {
          if (!mp4boxLoaded || typeof VideoDecoder === 'undefined') {
            resolve();
            return;
          }
          const url = CDN + clipFiles[clipIdx];
          const res = await fetch(url, { mode: 'cors' });
          if (!res.ok) {
            resolve();
            return;
          }
          const arrayBuffer = await res.arrayBuffer();
          arrayBuffer.fileStart = 0;

          const mp4box = MP4Box.createFile();
          mp4box.onError = () => resolve();

          mp4box.onReady = (info) => {
            try {
              const videoTrack = info.videoTracks[0];
              if (!videoTrack) {
                resolve();
                return;
              }
              const trackId = videoTrack.id;

              let description = null;
              if (videoTrack.mdia && videoTrack.mdia.minf && videoTrack.mdia.minf.stbl && videoTrack.mdia.minf.stbl.stsd) {
                for (const entry of videoTrack.mdia.minf.stbl.stsd.entries) {
                  if (entry.avcC) {
                    const stream = new MP4Box.DataStream(undefined, 0, MP4Box.DataStream.BIG_ENDIAN);
                    entry.avcC.write(stream);
                    description = new Uint8Array(stream.buffer, 8);
                    break;
                  }
                }
              }

              let frameIdx = 0;
              let inFlight = 0;
              const maxInFlight = 16;
              let sampleQueue = [];
              let decoder = null;

              function processQueue() {
                if (!decoder || decoder.state !== 'configured') return;
                while (sampleQueue.length > 0 && decoder.decodeQueueSize < 6 && inFlight < maxInFlight) {
                  const sample = sampleQueue.shift();
                  try {
                    const chunk = new EncodedVideoChunk({
                      type: sample.is_sync ? 'key' : 'delta',
                      timestamp: (1e6 * sample.cts) / sample.timescale,
                      duration: (1e6 * sample.duration) / sample.timescale,
                      data: sample.data
                    });
                    decoder.decode(chunk);
                  } catch (e) {}
                }
              }

              decoder = new VideoDecoder({
                output: async (frame) => {
                  inFlight++;
                  const curIdx = frameIdx++;
                  try {
                    const bitmap = await createImageBitmap(frame);
                    frame.close();
                    await encodeFrame(bitmap, clipIdx, curIdx);
                  } catch (err) {
                    try { frame.close(); } catch(e) {}
                  } finally {
                    inFlight--;
                    processQueue();
                  }
                },
                error: () => resolve()
              });

              decoder.ondequeue = () => processQueue();

              decoder.configure({
                codec: videoTrack.codec,
                codedWidth: videoTrack.video.width,
                codedHeight: videoTrack.video.height,
                description: description || undefined
              });

              mp4box.onSamples = (id, user, samples) => {
                for (let i = 0; i < samples.length; i++) {
                  sampleQueue.push(samples[i]);
                }
                processQueue();
              };

              mp4box.setExtractionOptions(trackId, null, { nbSamples: 100000 });
              mp4box.start();

              const checkDone = setInterval(async () => {
                if (sampleQueue.length === 0 && inFlight === 0 && decoder.decodeQueueSize === 0 && frameIdx >= 100) {
                  clearInterval(checkDone);
                  try {
                    await decoder.flush();
                    decoder.close();
                  } catch (e) {}
                  self.postMessage({ type: 'clipDone', clip: clipIdx, totalFrames: frameIdx });
                  resolve();
                }
              }, 100);

              setTimeout(() => {
                clearInterval(checkDone);
                resolve();
              }, 16000);

            } catch (err) {
              resolve();
            }
          };

          mp4box.appendBuffer(arrayBuffer);
          mp4box.flush();

        } catch (err) {
          resolve();
        }
      });
    }

    self.onmessage = async (e) => {
      const { type, isSmallScreen } = e.data;
      if (type === 'init') {
        isSmall = !!isSmallScreen;
        targetW = isSmall ? 1280 : 1600;
        targetH = isSmall ? 720 : 900;

        await Promise.all([decodeClip(0), decodeClip(1)]);
        await Promise.all([decodeClip(2), decodeClip(3)]);
        await decodeClip(4);
      }
    };
  `;

  let videoWorker: Worker | null = null;
  try {
    const workerBlob = new Blob([workerCode], { type: 'application/javascript' });
    videoWorker = new Worker(URL.createObjectURL(workerBlob));
    videoWorker.onmessage = (e) => {
      const data = e.data;
      if (data.type === 'frame') {
        const { clip, frameIndex, blob } = data;
        if (!clipBlobs[clip]) clipBlobs[clip] = [];
        clipBlobs[clip][frameIndex] = blob;
      }
    };
    videoWorker.postMessage({ type: 'init', isSmallScreen });
  } catch (err) {
    // Graceful fallback to stills
    videoWorker = null;
  }

  // Pre-fetching helper
  function requestFrameDecode(clip: number, frame: number) {
    const key = `${clip}:${frame}`;
    if (lru.has(key)) return;
    const blob = clipBlobs[clip]?.[frame];
    if (blob && decodesInFlight < 6) {
      decodesInFlight++;
      createImageBitmap(blob)
        .then((bmp) => {
          decodesInFlight--;
          if (lru.size >= MAX_LRU) {
            const oldestKey = lru.keys().next().value;
            if (oldestKey) {
              const oldBmp = lru.get(oldestKey);
              if (oldBmp && oldBmp !== lastDrawnBitmap) {
                oldBmp.close();
              }
              lru.delete(oldestKey);
            }
          }
          lru.set(key, bmp);
        })
        .catch(() => {
          decodesInFlight--;
        });
    }
  }

  function getFrameBitmap(clip: number, frame: number): ImageBitmap | null {
    const key = `${clip}:${frame}`;
    if (lru.has(key)) {
      const bmp = lru.get(key)!;
      lru.delete(key);
      lru.set(key, bmp);
      return bmp;
    }

    requestFrameDecode(clip, frame);

    // Look for nearest neighbor within 5 frames
    for (let offset = 1; offset <= 5; offset++) {
      const k1 = `${clip}:${frame + offset}`;
      if (lru.has(k1)) return lru.get(k1)!;
      const k2 = `${clip}:${frame - offset}`;
      if (lru.has(k2)) return lru.get(k2)!;
    }

    return lastDrawnBitmap;
  }

  // Staggered Entrance animation
  function startEntrance() {
    if (isReady) return;
    isReady = true;
    introAt = performance.now();
    document.body.classList.add('ready');

    const animateEl = (el: HTMLElement | null, delay: number, y: number, blur = false) => {
      if (!el) return;
      el.animate(
        [
          {
            opacity: 0,
            transform: `translateY(${y}px)`,
            filter: blur ? 'blur(10px)' : 'none'
          },
          {
            opacity: 1,
            transform: 'none',
            filter: 'none'
          }
        ],
        {
          duration: 1000,
          delay,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards'
        }
      );
    };

    animateEl(document.querySelector('.util'), 0, -14);
    animateEl(document.querySelector('nav.main'), 50, -14);
    animateEl(document.getElementById('heroIn'), 180, 28, true);
    animateEl(document.getElementById('rail'), 350, 0);
    animateEl(document.getElementById('counter'), 550, 16);
    animateEl(document.querySelector('a.round'), 600, 16);
  }

  // Hero still load detection + failsafes
  const heroImg = layerEls[0]?.querySelector('img');
  if (heroImg && heroImg.complete) {
    startEntrance();
  } else if (heroImg) {
    heroImg.addEventListener('load', () => startEntrance(), { once: true });
  }
  setTimeout(startEntrance, 2500);
  setTimeout(startEntrance, 4000);

  // Main render loop
  function render(t: number) {
    const isForward = t >= lastCur;
    const dir = isForward ? 1 : -1;

    // 1. Scene Stills Interpolation
    for (let k = 0; k < SCENE_KEYS.length; k++) {
      const keys = SCENE_KEYS[k];
      let op = 0;
      let sc = 1;
      let px = 0;
      let py = 0;

      if (t <= keys[0][0]) {
        op = keys[0][0] === 0 ? keys[0][1] : 0;
        sc = keys[0][2];
        px = keys[0][3];
        py = keys[0][4];
      } else if (t >= keys[keys.length - 1][0]) {
        op = keys[keys.length - 1][0] === 10 ? keys[keys.length - 1][1] : 0;
        sc = keys[keys.length - 1][2];
        px = keys[keys.length - 1][3];
        py = keys[keys.length - 1][4];
      } else {
        for (let i = 0; i < keys.length - 1; i++) {
          if (t >= keys[i][0] && t <= keys[i + 1][0]) {
            const span = keys[i + 1][0] - keys[i][0];
            const p = (t - keys[i][0]) / span;
            const e = ease(p);
            op = keys[i][1] + (keys[i + 1][1] - keys[i][1]) * e;
            sc = keys[i][2] + (keys[i + 1][2] - keys[i][2]) * e;
            px = keys[i][3] + (keys[i + 1][3] - keys[i][3]) * e;
            py = keys[i][4] + (keys[i + 1][4] - keys[i][4]) * e;
            break;
          }
        }
      }

      // Night-still focus for k = 6
      if (k === 6 && iw * sc > 1.3 * W) {
        const f = W / H < 0.6 ? 0.7 : 0.645;
        px += ((0.5 - f) * iw * sc) / W;
      }

      // Pan clamping
      const maxPanX = Math.max(0, (iw * sc - W) / 2 / W);
      const maxPanY = Math.max(0, (ih * sc - H) / 2 / H);
      px = clamp(px, -maxPanX, maxPanX);
      py = clamp(py, -maxPanY, maxPanY);

      layerState[k] = { op, sc, px, py };

      const el = layerEls[k];
      if (el) {
        el.style.opacity = op.toFixed(4);
        el.style.transform = `translate(${px * W}px, ${py * H}px) scale(${sc})`;
        el.style.visibility = op <= 0.001 ? 'hidden' : 'visible';
      }
    }

    // 2. Flight Clips & Canvas Scrubbing
    let activeClip = -1;
    let targetFrame = 0;

    if (t < 1.2) {
      flightCanvasOpacity = 0;
    } else {
      // Check spans
      for (let c = 0; c < FLIGHT_SPANS.length; c++) {
        const [start, end] = FLIGHT_SPANS[c];
        if (t >= start && t <= end) {
          activeClip = c;
          const p = (t - start) / (end - start);
          targetFrame = Math.round(p * 105);
          break;
        } else if (t > end) {
          const nextStart = c < 4 ? FLIGHT_SPANS[c + 1][0] : 9.3;
          if (t <= nextStart) {
            activeClip = c;
            targetFrame = 105; // Hold frame
            break;
          }
        }
      }

      if (t <= 9.0) {
        flightCanvasOpacity = 1;
      } else if (t <= 9.3) {
        flightCanvasOpacity = 1 - (t - 9.0) / 0.3;
      } else {
        flightCanvasOpacity = 0;
      }
    }

    // Render to Canvas
    if (activeClip >= 0 && flightCanvasOpacity > 0.001 && ctx) {
      const bmp = getFrameBitmap(activeClip, targetFrame);
      if (bmp) {
        lastDrawnBitmap = bmp;
        const bw = bmp.width;
        const bh = bmp.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = flightCanvas.width / dpr;
        const ch = flightCanvas.height / dpr;
        const s = Math.max(cw / bw, ch / bh);
        const dw = bw * s;
        const dh = bh * s;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(bmp, dx, dy, dw, dh);
        ctx.restore();
      }

      // Prefetch surrounding frames
      const stepAhead = isForward ? 1 : -1;
      for (let i = 1; i <= 12; i++) {
        const f = targetFrame + i * stepAhead;
        if (f >= 0 && f <= 105) {
          requestFrameDecode(activeClip, f);
        }
      }
    }

    flightCanvas.style.opacity = (lastDrawnBitmap ? flightCanvasOpacity : 0).toFixed(3);
    flightOn = flightCanvasOpacity >= 0.99 && lastDrawnBitmap !== null;

    // 3. Hero copy, dots, explore
    const hk = clamp((t - 1.2) / 0.45, 0, 1);
    if (heroEl) {
      heroEl.style.opacity = (1 - hk).toFixed(3);
      heroEl.style.filter = `blur(${8 * hk}px)`;
      heroEl.style.transform = `translateY(${-30 * hk}px)`;
      heroEl.style.pointerEvents = hk > 0.5 ? 'none' : 'auto';
    }

    const now = performance.now();
    const ik = clamp((now - introAt - 450) / 900, 0, 1);
    const ie = 1 - Math.pow(1 - ik, 3);

    if (dotsEl) {
      dotsEl.style.opacity = ((1 - hk) * ie).toFixed(3);
      dotsEl.style.transform = `translateY(${-30 * hk + (1 - ie) * 16}px)`;
    }
    if (exploreEl) {
      exploreEl.style.opacity = ((1 - hk) * ie).toFixed(3);
      exploreEl.style.transform = `translateY(${-30 * hk + (1 - ie) * 16}px)`;
      exploreEl.style.pointerEvents = hk > 0.5 || ie < 0.5 ? 'none' : 'auto';
    }

    // 4. Counter
    if (counterEl) {
      if (t >= 1.7) {
        counterEl.classList.add('big-on');
      } else {
        counterEl.classList.remove('big-on');
      }
    }

    if (rollerSmall) {
      const smText = t < 8.1 ? 'VALLEY LEVEL' : 'SUMMIT LEVEL';
      rollerSmall.set(smText, dir);
    }

    if (cWordEl && cNumEl) {
      if (t < 4.35) {
        cWordEl.textContent = 'GROUND FLOOR';
        cNumEl.style.display = 'none';
      } else {
        cWordEl.textContent = 'LEVEL';
        cNumEl.style.display = 'block';

        let lvl = 1;
        if (t < 4.6) lvl = 1;
        else if (t < 4.85) lvl = 2;
        else if (t < 5.0) lvl = 3;
        else if (t < 5.12) lvl = 8;
        else if (t < 5.24) lvl = 14;
        else if (t < 5.36) lvl = 21;
        else if (t < 5.46) lvl = 27;
        else if (t < 5.56) lvl = 33;
        else if (t < 5.66) lvl = 34;
        else if (t < 5.76) lvl = 36;
        else if (t < 6.45) lvl = 32;
        else if (t < 7.5) {
          lvl = 32 + Math.floor(((t - 6.45) / 1.05) * 16);
          lvl = Math.min(lvl, 48);
        } else {
          lvl = 48;
        }

        const numText = String(lvl).padStart(2, '0');
        if (rollerNum) {
          rollerNum.set(numText, dir);
        }
      }
    }

    // 5. Rail label & stat
    if (rollerRail) {
      let rText = '01';
      let isSmall = false;
      if (t < 1.7) {
        rText = '01';
        isSmall = false;
      } else if (t < 3.4) {
        rText = 'ARRIVAL';
        isSmall = true;
      } else if (t < 4.35) {
        rText = 'LOUNGE';
        isSmall = true;
      } else if (t < 5.6) {
        rText = 'FACADE';
        isSmall = true;
      } else if (t < 6.9) {
        rText = 'RESIDENCE';
        isSmall = true;
      } else if (t < 8.3) {
        rText = 'PANORAMIC';
        isSmall = true;
      } else if (t < 9.25) {
        rText = 'ROOFTOP';
        isSmall = true;
      } else {
        rText = '01';
        isSmall = false;
      }
      rollerRail.set(rText, dir, isSmall);
    }

    if (statEl) {
      statEl.classList.toggle('show', t >= 4.75 && t < 5.6);
    }

    // 6. Info caption
    if (infoEl && infoTEl) {
      infoEl.classList.toggle('show', t >= 1.7 && t < 9.25);
      infoTEl.textContent = t < 5.5 ? '24/7 SKI VALET' : '245 m² · 3 BEDROOMS';
    }

    // 7. Dashes
    if (dashesEl) {
      dashesEl.classList.toggle('show', t >= 1.7 && t < 5.55);
      let activeDash = 0;
      if (t < 3.3) activeDash = 0;
      else if (t < 4.35) activeDash = 1;
      else if (t < 6.6) activeDash = 2;
      else if (t < 8.1) activeDash = 3;
      else activeDash = 4;

      dashBars.forEach((bar, idx) => {
        bar.classList.toggle('on', idx === activeDash);
      });
    }

    // 8. Residence caption
    if (resiEl) {
      resiEl.classList.toggle('show', t >= 5.6 && t < 8.1);
    }

    // 9. Golden-hour timeline
    if (tlEl && scrubEl && nowEl) {
      tlEl.classList.toggle('show', t >= 5.6 && t < 9.25);
      const f = clamp((t - 5.6) / 3.65, 0, 1);
      scrubEl.style.left = `${(f * 100).toFixed(2)}%`;
      nowEl.style.left = `${(f * 100).toFixed(2)}%`;

      const totalMins = 16 * 60 + Math.round(f * 270);
      const hh = String(Math.floor(totalMins / 60)).padStart(2, '0');
      const mm = String(totalMins % 60).padStart(2, '0');
      const phase = t < 7.0 ? 'GOLDEN HOUR' : t < 8.2 ? 'SUNSET' : 'DINING';
      nowEl.textContent = `${hh}:${mm} · ${phase}`;
    }

    // 10. Scene tags
    tagEls.forEach((tag) => {
      const k = parseInt(tag.dataset.k || '0', 10);
      const u = parseFloat(tag.dataset.u || '0');
      const v = parseFloat(tag.dataset.v || '0');
      const inTime = parseFloat(tag.dataset.in || '0');
      const outTime = parseFloat(tag.dataset.out || '0');

      const st = layerState[k];
      const x0 = (W - iw) / 2 + u * iw;
      const y0 = (H - ih) / 2 + v * ih;

      let x: number;
      let y: number;

      if (flightOn && k >= 1 && k <= 5) {
        x = x0;
        y = y0;
      } else {
        x = W / 2 + (x0 - W / 2) * st.sc + st.px * W;
        y = H / 2 + (y0 - H / 2) * st.sc + st.py * H;
      }

      const tagWidth = tag.offsetWidth || 120;
      x = clamp(x, tagWidth / 2 + 8, W - tagWidth / 2 - 8);

      tag.style.left = `${x}px`;
      tag.style.top = `${y}px`;

      const isInside = t >= inTime && t <= outTime;
      const isVisible = isInside && (st.op > 0.4 || flightOn);
      tag.classList.toggle('show', isVisible);
    });

    // 11. Finale
    if (finaleEl) {
      finaleEl.classList.toggle('fin-on', t >= 9.25);
    }

    // 12. Light trace on Night still (k = 6)
    if (traceEl) {
      const st6 = layerState[6];
      if (t >= 9.0 && st6.op > 0.001) {
        const x0 = (W - iw) / 2 + 0.7715 * iw;
        const y0A = (H - ih) / 2 + 0.17 * ih;
        const y0B = (H - ih) / 2 + 0.875 * ih;

        const xA = W / 2 + (x0 - W / 2) * st6.sc + st6.px * W;
        const yA = H / 2 + (y0A - H / 2) * st6.sc + st6.py * H;
        const yB = H / 2 + (y0B - H / 2) * st6.sc + st6.py * H;

        const tk = clamp((t - 9.5) / 0.5, 0, 1);
        traceEl.style.left = `${xA}px`;
        traceEl.style.top = `${yA}px`;
        traceEl.style.height = `${Math.max(0, yB - yA)}px`;
        traceEl.style.transform = `scaleY(${ease(tk)})`;
        traceEl.style.opacity = `${(Math.min(1, 3 * tk) * st6.op).toFixed(3)}`;
      } else {
        traceEl.style.opacity = '0';
      }
    }

    lastCur = t;
  }

  // Animation frame loop
  function tick() {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 1000;
    const innerH = window.innerHeight || 800;
    const maxScroll = (scrollHeight - innerH) * 0.96;

    target = maxScroll > 0 ? clamp((scrollY / maxScroll) * 10, 0, 10) : 0;

    if (prefersReducedMotion) {
      cur = target;
    } else {
      cur += (target - cur) * 0.085;
      if (Math.abs(target - cur) < 0.0005) {
        cur = target;
      }
    }

    render(cur);
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // Smooth scroll links & navigation interactivity
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = (link as HTMLAnchorElement).getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();

      let targetTime = 0;
      if (href === '#chalets') targetTime = 5.8;
      else if (href === '#amenities') targetTime = 4.0;
      else if (href === '#architecture') targetTime = 0.0;
      else if (href === '#location') targetTime = 2.2;
      else if (href === '#gallery') targetTime = 9.5;
      else if (href === '#book') targetTime = 9.6;
      else if (href === '#tour') targetTime = 8.8;

      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const innerH = window.innerHeight;
      const maxScroll = (scrollHeight - innerH) * 0.96;
      const targetScrollY = (targetTime / 10) * maxScroll;

      window.scrollTo({
        top: targetScrollY,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  // Mobile burger toggle
  const burgerBtn = document.querySelector('button.burger');
  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      const links = document.querySelector('nav.main .links') as HTMLElement;
      if (links) {
        if (links.style.display === 'flex') {
          links.style.display = '';
        } else {
          links.style.display = 'flex';
          links.style.position = 'fixed';
          links.style.top = '70px';
          links.style.left = '20px';
          links.style.right = '20px';
          links.style.background = 'rgba(29, 47, 87, 0.95)';
          links.style.backdropFilter = 'blur(12px)';
          links.style.padding = '20px';
          links.style.borderRadius = '8px';
          links.style.flexDirection = 'column';
          links.style.gap = '16px';
          links.style.zIndex = '10';
        }
      }
    });
  }
}
