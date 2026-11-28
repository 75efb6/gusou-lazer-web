import type { ChatMessage } from './chat';
import type { User } from './user';

/**
 * 各通知类型写入 `notifications.details` 的字段并集。
 * 具体出现哪些字段取决于 `name`，未列出的键仍由后端原样透传。
 */
export interface NotificationDetails extends Record<string, unknown> {
  /** 频道通知的频道类型，例如 pm / team */
  type?: string;
  /** 频道通知标题、团队申请中的用户名、成就名称 */
  title?: string;
  /** 频道通知的发送者用户名 */
  username?: string;
  /** 频道名（团队/公告等频道通知） */
  name?: string;
  /** 发送者头像、团队旗帜或成就图标 */
  cover_url?: string;
  /** 成就描述 */
  description?: string;
  /** 成就资源 ID */
  slug?: string;
  achievement_id?: number;
  achievement_mode?: string;
  user_id?: number;
}

export interface APINotification {
  id: number;
  name: string;
  created_at: string;
  object_type: string;
  object_id: string;
  source_user_id?: number;
  is_read: boolean;
  details: NotificationDetails;
}

export interface NotificationsResponse {
  has_more: boolean;
  notifications: APINotification[];
  unread_count: number;
  notification_endpoint: string;
}

export interface UnreadCount {
  total: number;
  team_requests: number;
  private_messages: number;
  friend_requests: number;
}

export interface SocketMessage {
  event: string;
  data?: Record<string, unknown>;
  error?: string;
}

export interface ChatEvent extends SocketMessage {
  event: 'chat.message.new' | 'chat.start' | 'chat.end';
  data?: {
    messages?: ChatMessage[];
    users?: User[];
  };
}

export interface NotificationEvent extends SocketMessage {
  event: 'new_private_notification';
  data?: {
    name: string;
    object_type: string;
    object_id: number;
    source_user_id: number;
    details: NotificationDetails;
  };
}
