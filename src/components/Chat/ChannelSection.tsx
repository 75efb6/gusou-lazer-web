import React from 'react';

interface ChannelSectionProps {
  title: string;
  count: number;
  expanded: boolean;
  onToggle: () => void;
  /** 标题右侧的图标按钮（公共频道刷新等） */
  action?: React.ReactNode;
  /** 收起时的提示不给渲染，展开且为空时显示 */
  emptyHint?: string;
  children: React.ReactNode;
}

/**
 * 侧栏分节：设计稿里只有一枚小号分组标题，没有折叠箭头与计数。
 * 标题本身可点击折叠/展开，悬停时变色以提示可交互。
 */
const ChannelSection: React.FC<ChannelSectionProps> = ({
  title,
  count,
  expanded,
  onToggle,
  action,
  emptyHint,
  children,
}) => {
  return (
    <section>
      <div className="flex items-center">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="group flex min-w-0 flex-1 items-center rounded-md px-2.5 pb-1.5 pt-2.5 text-left"
        >
          <span className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-text-muted transition-colors group-hover:text-text-secondary">
            {title}
          </span>
        </button>

        {action}
      </div>

      {expanded && (
        <div className="space-y-0.5">
          {count === 0 && emptyHint ? (
            <p className="px-2.5 pb-1 text-[11px] text-text-muted">{emptyHint}</p>
          ) : (
            children
          )}
        </div>
      )}
    </section>
  );
};

export default ChannelSection;
