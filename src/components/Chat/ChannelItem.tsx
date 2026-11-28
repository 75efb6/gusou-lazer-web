import React from 'react';
import { FiHash, FiLock, FiMessageCircle, FiUsers } from 'react-icons/fi';
import type { ChatChannel } from '../../types';
import { DEFAULT_AVATAR_URL, nextAvatarFallback } from '../../utils/avatar';
import { useTranslation } from 'react-i18next';

interface ChannelItemProps {
  channel: ChatChannel;
  isSelected: boolean;
  onClick: () => void;
}

/** 私聊频道名里可能带前缀，取首字母时先剥掉 */
const getInitial = (name: string): string => {
  const cleaned = name.replace(/^\s*(私聊|PM|DM)\s*[:：]\s*/i, '').trim();
  return cleaned.charAt(0).toUpperCase() || '?';
};

/**
 * 侧栏里的频道行：三种类型共用同一套布局（36px 图标位 + 标题 + 次要信息），
 * 只在图标位区分——
 * - 私聊：对方头像，取不到就用默认头像；
 * - 团队：频道 DTO 里没有可靠的团队头像，一律用团队图标；
 * - 公共/私有：`#` / 锁。
 */
const ChannelItem: React.FC<ChannelItemProps> = ({ channel, isSelected, onClick }) => {
  const { t } = useTranslation();

  // 私聊头像来源优先级：用户资料 > 服务端给的 icon > 默认头像
  const primaryAvatar = React.useMemo(() => {
    if (channel.type !== 'PM') return null;
    return channel.user_info?.avatar_url || channel.icon || DEFAULT_AVATAR_URL;
  }, [channel.type, channel.user_info?.avatar_url, channel.icon]);

  const [avatarSrc, setAvatarSrc] = React.useState<string | null>(primaryAvatar);
  const [avatarFailed, setAvatarFailed] = React.useState(false);

  React.useEffect(() => {
    setAvatarSrc(primaryAvatar);
    setAvatarFailed(false);
  }, [primaryAvatar]);

  const hasUnreadMessages = React.useMemo(() => {
    if (channel.last_read_id !== undefined && channel.last_message_id !== undefined) {
      return channel.last_read_id < channel.last_message_id;
    }
    return false;
  }, [channel.last_read_id, channel.last_message_id]);

  const lastMessage = channel.recent_messages?.[0];

  const preview = React.useMemo(() => {
    if (!lastMessage) return channel.description || t('messages.sidebar.noMessage');
    const senderName = lastMessage.sender?.username || t('messages.sidebar.unknownUser');
    if (lastMessage.is_action) return `* ${senderName} ${lastMessage.content}`;
    return `${senderName}: ${lastMessage.content}`;
  }, [channel.description, lastMessage, t]);

  const handleAvatarError = () => {
    // 自定义头像 404 时退到默认头像；默认头像也挂了就放弃，改画首字母
    const fallback = avatarSrc ? nextAvatarFallback(avatarSrc) : null;
    if (fallback) {
      setAvatarSrc(fallback);
      return;
    }
    setAvatarFailed(true);
  };

  const renderIcon = () => {
    if (channel.type === 'PM' && avatarSrc && !avatarFailed) {
      return (
        <img
          src={avatarSrc}
          alt={channel.name}
          className="h-9 w-9 rounded-lg bg-gray-100 object-cover dark:bg-gray-700"
          onError={handleAvatarError}
          draggable={false}
        />
      );
    }

    if (channel.type === 'TEAM') {
      // 拿不到可靠的团队头像，统一用团队图标，避免一半图片一半首字母
      return (
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-osu-pink/15 text-osu-pink">
          <FiUsers size={16} />
        </span>
      );
    }

    if (channel.type === 'PM') {
      return (
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-500/15 text-sm font-semibold text-gray-600 dark:text-gray-300">
          {getInitial(channel.name)}
        </span>
      );
    }

    switch (channel.type) {
      case 'PUBLIC':
        return (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-500">
            <FiHash size={18} />
          </span>
        );
      case 'PRIVATE':
        return (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/15 text-purple-500">
            <FiLock size={16} />
          </span>
        );
      default:
        return (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-500/15 text-gray-500">
            <FiMessageCircle size={16} />
          </span>
        );
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isSelected ? 'true' : undefined}
      className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors ${
        isSelected
          ? 'bg-osu-pink/10 ring-1 ring-inset ring-osu-pink/20'
          : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
      }`}
    >
      <span className="relative flex-shrink-0">{renderIcon()}</span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span
            className={`truncate text-sm ${
              isSelected
                ? 'font-semibold text-osu-pink'
                : hasUnreadMessages
                  ? 'font-semibold text-gray-900 dark:text-white'
                  : 'font-medium text-gray-900 dark:text-white'
            }`}
          >
            {channel.name}
          </span>
          {hasUnreadMessages && (
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-osu-pink" />
          )}
        </span>
        <span
          className={`mt-0.5 block truncate text-xs ${
            hasUnreadMessages
              ? 'font-medium text-gray-700 dark:text-gray-200'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          {preview}
        </span>
      </span>
    </button>
  );
};

export default ChannelItem;
