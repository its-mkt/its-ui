import React, { useEffect, useRef } from 'react';

/**
 * data-tip="제목|값" 속성이 있는 요소에 마우스를 올리면 커서 옆에 뜨는 공용 툴팁 자리 — 앱에 한 번만 둔다.
 * 표 머리글 설명(Th·SortableTh 의 tip)도 이것으로 보인다. data-tip-desc 가 있으면 줄바꿈되는 설명 모양,
 * data-tip-pos="top" 이면 요소 바로 위에 붙인다.
 */
export const TipHost: React.FC = () => {
  const tipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const tip = tipRef.current;
      if (!tip) return;
      const target = e.target as HTMLElement | null;
      const t = target?.closest?.('[data-tip]') as HTMLElement | null;
      if (!t || !t.dataset.tip) {
        // 차트(MultiChart · BarSeriesChart)가 기간 칸 위에서 같은 자리를 직접 채우는 중이면 건드리지 않는다
        if (target?.closest?.('.its-chart-slice, .its-bar-series-chart-hit')) return;
        tip.classList.remove('desc');
        tip.style.opacity = '0';
        return;
      }
      const [h, v] = t.dataset.tip.split('|');
      // 글자는 textContent 로만 넣는다 (data-tip 에 HTML 이 들어 있어도 실행되지 않게)
      const head = document.createElement('span');
      head.textContent = h ?? '';
      const body = document.createElement('b');
      body.textContent = v ?? '';
      tip.replaceChildren(head, body);
      tip.classList.toggle('desc', t.dataset.tipDesc !== undefined);
      const w = tip.offsetWidth;
      const x = e.clientX + 12 + w > window.innerWidth ? e.clientX - 12 - w : e.clientX + 12;
      tip.style.left = `${x}px`;
      const tipH = tip.offsetHeight;
      const top =
        t.dataset.tipPos === 'top'
          ? t.getBoundingClientRect().top - 8 - tipH
          : e.clientY + 12 + tipH > window.innerHeight
            ? e.clientY - 12 - tipH
            : e.clientY + 12;
      tip.style.top = `${Math.max(0, top)}px`;
      tip.style.opacity = '1';
    };

    document.addEventListener('pointermove', onMove);
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return <div className="its-tip" id="its-tip" ref={tipRef} />;
};
