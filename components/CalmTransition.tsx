import React from 'react';

interface CalmTransitionProps {
  viewKey: string;
  children: React.ReactNode;
}

/**
 * Wraps content in a slow, "breathing" animation.
 * Triggered whenever the `viewKey` changes.
 */
export const CalmTransition: React.FC<CalmTransitionProps> = ({ viewKey, children }) => {
  return (
    <div 
      key={viewKey} // React key forces re-mount and re-animation
      className="h-full w-full animate-calmIn"
    >
      {children}
    </div>
  );
};