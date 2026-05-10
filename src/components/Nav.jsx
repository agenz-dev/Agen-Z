import { useState, useEffect, useRef } from 'react';
import MainNav from './MainNav';
import FloatNav from './FloatNav';

export default function Nav() {
  const [floating, setFloating] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setFloating(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <MainNav navRef={navRef} />
      <FloatNav visible={floating} />
    </>
  );
}
