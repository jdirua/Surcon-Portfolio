'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as Icons from './icons';

const iconComponents = Object.values(Icons);

const getRandomIcon = () => {
  const Icon = iconComponents[Math.floor(Math.random() * iconComponents.length)];
  return <Icon />;
};

interface FloatingIcon {
  id: number;
  component: React.ReactNode;
  left: number;
}

export default function FloatingIcons() {
  const [icons, setIcons] = useState<FloatingIcon[]>([]);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleScroll = useCallback(() => {
    setIcons([]);
    setIsScrolling(true);

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 500); // Consider scroll stopped after 500ms
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [handleScroll]);

  useEffect(() => {
    if (isScrolling) {
      return;
    }

    const addIcon = () => {
      setIcons(currentIcons => {
        if (currentIcons.length >= 4) {
          return currentIcons;
        }

        const newIcon: FloatingIcon = {
          id: Date.now() + Math.random(),
          component: getRandomIcon(),
          left: Math.random() * 90,
        };

        setTimeout(() => {
          setIcons(prevIcons => prevIcons.filter(icon => icon.id !== newIcon.id));
        }, 7000); // Remove icon after 7s animation

        return [...currentIcons, newIcon];
      });
    };

    addIcon();
    const interval = setInterval(addIcon, 2000);

    return () => clearInterval(interval);
  }, [isScrolling]);

  return (
    <div className="floating-icons">
      {icons.map((icon) => (
        <div
          key={icon.id}
          className="floating-icon"
          style={{ left: `${icon.left}%` }}
        >
          {icon.component}
        </div>
      ))}
    </div>
  );
}
