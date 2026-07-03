import React, { useEffect, useState, useRef } from 'react';

interface StatsCounterProps {
  targetValue: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

export default function StatsCounter({ targetValue, duration = 1500, prefix = '', suffix = '', label, decimals = 0 }: StatsCounterProps) {
  const [count, setCount] = useState<number>(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = targetValue;
    const totalSteps = 40;
    const stepTime = duration / totalSteps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const current = start + (end - start) * (step / totalSteps);
      setCount(current);

      if (step >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, targetValue, duration]);

  return (
    <div ref={elementRef} className="bg-white px-6 py-6 rounded-2xl border border-gray-100 shadow-sm text-center flex flex-col justify-center items-center group hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
      <div className="font-display text-4xl md:text-5xl text-brand-terracotta tracking-tight font-extrabold flex items-center justify-center">
        <span>{prefix}</span>
        <span>{count.toFixed(decimals)}</span>
        <span>{suffix}</span>
      </div>
      <div className="text-xs font-bold text-brand-slate uppercase tracking-wider mt-2">
        {label}
      </div>
    </div>
  );
}
