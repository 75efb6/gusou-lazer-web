import React from 'react';

/**
 * 消息中心已从独立路由改为全局 overlay，打开状态放在 Context 里，
 * 这样导航栏、通知入口以及任意页面都能唤起同一个实例。
 */
export interface MessageCenterContextValue {
  isOpen: boolean;
  openMessageCenter: () => void;
  closeMessageCenter: () => void;
  toggleMessageCenter: () => void;
}

export const MessageCenterContext = React.createContext<MessageCenterContextValue | null>(null);
