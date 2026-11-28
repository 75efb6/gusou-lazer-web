import React from 'react';
import { ChevronDown } from 'lucide-react';

interface ChannelSectionProps {
  title: string;
  count: number;
  expanded: boolean;
  onToggle: () => void;
  /** 标题右侧的图标按钮（公共频道刷新、私聊新建等） */
  action?: React.ReactNode;
  /** 收起时的提示不给渲染，展开且为空时显示 */
  emptyHint?: string;
  children: React.ReactNode;
}

/**
 * 侧栏分节：标题行可点击展开/收起，右侧留一个动作位。
 * 三个分节（公共/团队/私聊）共用它，保证标题与间距完全一致。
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
    <section className="pb-1">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="flex min-w-0 flex-1 items-center gap-1 rounded-md px-1.5 py-1.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <ChevronDown
            size={14}
            className={`flex-shrink-0 transition-transform duration-200 ${
              expanded ? '' : '-rotate-90'
            }`}
          />
          <span className="truncate">{title}</span>
          <span className="ml-1 flex-shrink-0 text-[11px] font-medium normal-case text-gray-400 dark:text-gray-500">
            {count}
          </span>
        </button>

        {action}
      </div>

      {expanded && (
        <div className="mt-0.5 space-y-0.5">
          {count === 0 && emptyHint ? (
            <p className="px-2 py-1.5 text-xs text-gray-400 dark:text-gray-500">{emptyHint}</p>
          ) : (
            children
          )}
        </div>
      )}
    </section>
  );
};

export default ChannelSection;
