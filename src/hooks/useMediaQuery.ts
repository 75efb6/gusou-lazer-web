import { useEffect, useState } from 'react';

/**
 * 订阅一条 CSS media query。
 *
 * 只在需要「按断点切换 DOM 结构」时使用；纯样式差异交给 Tailwind 的响应式前缀，
 * 避免 resize 时整棵子树重排。
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const list = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);

    // query 变化时先同步一次，避免沿用上一条 query 的结果
    setMatches(list.matches);
    list.addEventListener('change', handleChange);
    return () => list.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
};

export default useMediaQuery;
