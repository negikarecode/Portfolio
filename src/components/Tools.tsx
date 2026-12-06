import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { RetroWindow } from './ui/RetroWindow';
import { RetroToolIcon } from './ui/RetroToolIcon';
import { useInView } from '../hooks/useInView';

export const Tools: React.FC = () => {
  const { skills: toolGroups } = portfolioData;
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.1 });
  const totalTools = toolGroups.reduce((sum, group) => sum + group.skills.length, 0);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayCount(totalTools);
      return;
    }

    const duration = 600;
    const startTime = performance.now();

    const animateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const current = Math.floor(progress * totalTools);
      setDisplayCount(current);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setDisplayCount(totalTools);
      }
    };

    const rafId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, totalTools]);

  let globalToolIndex = 0;

  return (
    <section id="tools" ref={ref} className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <RetroWindow
        id="tools-window"
        title="C:\ARYAN\tools"
        showAccentBar={true}
        className="shadow-retro-lg"
      >
        <div className="text-center mb-8">
          <h2 className="font-mono text-xl sm:text-2xl font-bold uppercase tracking-widest text-olive-900">
            TOOLS &amp; STACK
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-olive-800 mt-1 leading-relaxed">
            "Core backend, data, messaging, and infrastructure stack."
          </p>
        </div>

        {/* 2x2 Category Grid on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {toolGroups.map((group, gIdx) => {
            const isSingleColGroup = group.skills.length <= 3;

            return (
              <div
                key={group.title}
                className={`bg-white/85 border-2 border-olive-900/25 rounded-lg p-5 sm:p-6 shadow-retro-xs flex flex-col h-full fade-rise-item ${
                  isInView ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${gIdx * 90}ms` }}
              >
                {/* Group Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-olive-900/15">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-peach border border-olive-900/20 shrink-0" />
                    <h3 className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-olive-950 truncate">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-olive-700 bg-olive-100 px-2 py-0.5 rounded-xs border border-olive-900/15 shrink-0">
                    {group.skills.length} items
                  </span>
                </div>

                {/* Tool Tiles Grid */}
                <div
                  className={`grid gap-2.5 flex-1 content-start ${
                    isSingleColGroup ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {group.skills.map((tool, tIdx) => {
                    const currentIdx = globalToolIndex++;
                    const isOddTail = !isSingleColGroup && group.skills.length % 2 === 1 && tIdx === group.skills.length - 1;
                    return (
                      <div key={tool.name} className={isOddTail ? 'sm:col-span-2' : ''}>
                        <RetroToolIcon
                          name={tool.name}
                          iconType={tool.iconType}
                          delayMs={currentIdx * 28}
                          isVisible={isInView}
                          layout="horizontal"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote bar */}
        <div className="mt-8 pt-5 border-t-2 border-dashed border-olive-900/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-mono text-olive-800">
          <span aria-label={`${totalTools} technologies`}>
            <span aria-hidden="true" className="tools-counter-badge">
              {displayCount} technologies
            </span>
            <span className="sr-only">{totalTools} technologies</span>
          </span>
          <span className="font-bold text-copper">Production &amp; load-tested stack</span>
        </div>
      </RetroWindow>
    </section>
  );
};
