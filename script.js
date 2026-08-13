const wheelOutcomes = [
  { label: 'بالبركة!', text: 'بالبركة ربحت شيء حلو 🎁', icon: '🎉', type: 'prize' },
  { label: 'حاول مرة ثانية', text: 'حاول مرة ثانية — الحظ يحب المحاولة!', icon: '🔄', type: 'retry' },
  { label: 'راحت عليك', text: 'راحت عليك يا الوحش 😴', icon: '😴', type: 'miss' },
  { label: 'تحدي ربع ساعة', text: 'حط تلفونك عندنا لمدة ربع ساعة وعقب تعال.', icon: '📱', type: 'challenge' },
  { label: 'تحدي تيك توك', text: 'احذف التيك توك لمدة ساعة.', icon: '📵', type: 'challenge' },
  { label: 'تحدي الإشعارات', text: 'صك إشعاراتك لمدة ساعتين.', icon: '🔕', type: 'challenge' },
];

const wheel = document.getElementById('challengeWheel');
const spinButton = document.getElementById('spinWheelBtn');
const result = document.getElementById('wheelResult');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let rotation = 0;
let isSpinning = false;

spinButton.addEventListener('click', () => {
  if (isSpinning) return;

  isSpinning = true;
  spinButton.disabled = true;
  spinButton.innerHTML = '<span aria-hidden="true">🌀</span> جارية اللفة...';

  const outcomeIndex = Math.floor(Math.random() * wheelOutcomes.length);
  const segmentCenter = outcomeIndex * 60 + 30;
  const currentPosition = ((rotation % 360) + 360) % 360;
  const targetPosition = (360 - segmentCenter) % 360;
  const extraTurns = reduceMotion ? 0 : 5 + Math.floor(Math.random() * 3);
  const adjustment = (targetPosition - currentPosition + 360) % 360;
  rotation += adjustment + extraTurns * 360;

  wheel.style.transition = reduceMotion
    ? 'transform 0.01ms linear'
    : 'transform 4.8s cubic-bezier(0.12, 0.82, 0.16, 1)';
  wheel.style.transform = `rotate(${rotation}deg)`;

  window.setTimeout(() => {
    const outcome = wheelOutcomes[outcomeIndex];
    result.className = `wheel-result ${outcome.type} is-revealed`;
    result.innerHTML = `
      <div class="wheel-result-icon" aria-hidden="true">${outcome.icon}</div>
      <p class="wheel-result-eyebrow">${outcome.label}</p>
      <h2 class="wheel-result-title">نتيجتك</h2>
      <p class="wheel-result-text">${outcome.text}</p>
    `;
    spinButton.disabled = false;
    spinButton.innerHTML = '<span aria-hidden="true">☀️</span> لف مرة ثانية';
    isSpinning = false;
  }, reduceMotion ? 20 : 4850);
});
