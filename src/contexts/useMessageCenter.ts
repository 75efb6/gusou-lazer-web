import { useContext } from 'react';
import { MessageCenterContext } from './messageCenterContextCore';

export const useMessageCenter = () => {
  const ctx = useContext(MessageCenterContext);
  if (!ctx) {
    throw new Error('useMessageCenter must be used within MessageCenterProvider');
  }
  return ctx;
};
