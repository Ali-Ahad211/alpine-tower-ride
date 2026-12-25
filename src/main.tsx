import './index.css';
import { initHaldenPeaks } from './ride.ts';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initHaldenPeaks();
  });
} else {
  initHaldenPeaks();
}
