/// <reference types="react-scripts" />

declare module '*.jpg';
declare module '*.png';
declare module '*.svg';
declare module '*.pdf';
declare module '*.scss';
declare module '*.css';

declare module 'react-typing-effect' {
  import { ComponentType } from 'react';
  interface ReactTypingEffectProps {
    text: string | string[];
    className?: string;
    cursor?: string;
    eraseDelay?: number;
    typingDelay?: number;
    speed?: number;
    eraseSpeed?: number;
    displayTextRenderer?: (text: string, currentItem: string) => JSX.Element;
  }
  const ReactTypingEffect: ComponentType<ReactTypingEffectProps>;
  export default ReactTypingEffect;
}

declare module 'react-awesome-slider' {
  import { ComponentType, ReactNode } from 'react';
  interface AwesomeSliderProps {
    className?: string;
    selected?: number;
    animation?: string;
    cssModule?: any;
    organicArrows?: boolean;
    bullets?: boolean;
    children?: ReactNode;
    onTransitionStart?: (info: any) => void;
    onTransitionEnd?: (info: any) => void;
  }
  const AwesomeSlider: ComponentType<AwesomeSliderProps>;
  export default AwesomeSlider;
}

declare module 'react-awesome-slider/src/core/styles.scss';
declare module 'react-awesome-slider/src/styled/fold-out-animation/fold-out-animation.scss';
