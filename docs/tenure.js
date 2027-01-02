// 시작 월과 이번 달을 모두 포함해 재직 기간을 계산
for (const el of document.querySelectorAll('[data-since]')) {
  const [year, month] = el.dataset.since.split('-').map(Number);
  const now = new Date();
  const total = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  el.textContent = `(${[years && `${years}년`, months && `${months}개월`].filter(Boolean).join(' ')})`;
}
