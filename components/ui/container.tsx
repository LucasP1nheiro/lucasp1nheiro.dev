import React from 'react';

import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
  return (
    <div className={cn('mx-auto w-full max-w-[680px] px-4 sm:px-6', className)}>
      {children}
    </div>
  );
};

export default Container;
