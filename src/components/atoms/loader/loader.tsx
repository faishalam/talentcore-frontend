import React from 'react';
import { ThreeDot } from 'react-loading-indicators';

const Loader: React.FC<{
  text?: string;
  size?: 'small' | 'medium' | 'large';
  style?: React.CSSProperties;
  variant?: 'pulsate' | 'bob' | 'brick-stack' | 'bounce';
}> = ({ text, size, style, variant }) => {
  return (
    <div
      style={{ zIndex: 3000, backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
      className="fixed inset-0 flex flex-col justify-center items-center gap-4"
    >
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl flex flex-col items-center shadow-2xl">
        <ThreeDot
          variant={variant || 'pulsate'}
          color="#2684c6"
          size={size || 'medium'}
          text={text}
          textColor="#2684c6"
          style={style}
        />
      </div>
    </div>
  );
};
export default Loader;
