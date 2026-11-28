import React, { useCallback, useMemo, useState } from 'react';
import { MessageCenterContext } from './messageCenterContextCore';
import type { MessageCenterContextValue } from './messageCenterContextCore';

export const MessageCenterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openMessageCenter = useCallback(() => setIsOpen(true), []);
  const closeMessageCenter = useCallback(() => setIsOpen(false), []);
  const toggleMessageCenter = useCallback(() => setIsOpen((prev) => !prev), []);

  const value = useMemo<MessageCenterContextValue>(
    () => ({ isOpen, openMessageCenter, closeMessageCenter, toggleMessageCenter }),
    [isOpen, openMessageCenter, closeMessageCenter, toggleMessageCenter]
  );

  return <MessageCenterContext.Provider value={value}>{children}</MessageCenterContext.Provider>;
};
