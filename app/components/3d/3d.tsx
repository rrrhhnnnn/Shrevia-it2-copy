'use client'

import React, { useEffect, useState } from 'react';
import { Cloud, renderSimpleIcon, ICloud, SimpleIcon } from 'react-icon-cloud';
import { 
  siJavascript, siTypescript, siReact, siHtml5, siCss, siFlutter, siAndroid, 
  siNginx, siGithub, siGit, siDocker, siNextdotjs, siNodedotjs, siFirebase,
  siPython, siCplusplus, siGo, siRust, siPhp,
  siVuedotjs, siAngular, siSvelte, siTailwindcss, siBootstrap, siSass,
  siMongodb, siPostgresql, siMysql, siRedis, siGraphql, siSupabase,
  siGooglecloud, siVercel, siNetlify,
  siLinux, siUbuntu, siFigma, siPostman, siJira,
  siRedux, siWebpack, siVite, siJest, siCypress
} from 'simple-icons/icons';
import styles from './3d.module.css';

const icons = [
  siJavascript, siTypescript, siReact, siHtml5, siCss, siFlutter, siAndroid,
  siNginx, siGithub, siGit, siDocker, siNextdotjs, siNodedotjs, siFirebase,
  siPython, siCplusplus, siGo, siRust, siPhp,
  siVuedotjs, siAngular, siSvelte, siTailwindcss, siBootstrap, siSass,
  siMongodb, siPostgresql, siMysql, siRedis, siGraphql, siSupabase,
  siGooglecloud, siVercel, siNetlify,
  siLinux, siUbuntu, siFigma, siPostman, siJira,
  siRedux, siWebpack, siVite, siJest, siCypress
];

const cloudProps: Omit<ICloud, 'children'> = {
  containerProps: {
    className: styles.cloudCanvasContainer
  },
  options: {
    clickToFront: 500,
    depth: 1,
    imageScale: 2,
    initial: [0.1, -0.1],
    outlineColour: '#0000',
    reverse: true,
    tooltip: 'native',
    tooltipDelay: 0,
    wheelZoom: false,
    
    // CHANGE: Drag false kar diya taki Mouse Hover wapas kaam kare
    dragControl: false, 
    
    // Speed control for smooth hover reaction
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

const renderCustomIcon = (icon: SimpleIcon, theme: string) => {
  const bgHex = theme === 'light' ? '#f3f2ef' : '#080510';
  const fallbackHex = theme === 'light' ? '#6e6e73' : '#ffffff';
  const minContrastRatio = theme === 'dark' ? 2 : 1.2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: any) => e.preventDefault(),
    },
  });
};

export default function IconSphere() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className={styles.sphereWrapper}>
      <div className={styles.glowEffect} />
      <Cloud {...cloudProps}>
        {icons.map((icon) => (
          <React.Fragment key={icon.slug}>
            {renderCustomIcon(icon, 'dark')}
          </React.Fragment>
        ))}
      </Cloud>
    </div>
  );
}