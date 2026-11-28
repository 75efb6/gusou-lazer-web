/**
 * 默认头像。`public/default.jpg` 是项目里已有的占位图，
 * 服务端 User.avatar_url 的默认值也是同一张图（lazer-data.g0v0.top/default.jpg），
 * 两处保持一致，避免“有头像 / 无头像”在视觉上出现两套风格。
 */
export const DEFAULT_AVATAR_URL = '/default.jpg';

/**
 * 头像加载失败时的降级链：先换默认头像，默认头像也挂了才放弃（交给调用方画图标/首字母）。
 * 返回本次要切换到的地址；返回 null 表示已无路可退。
 */
export const nextAvatarFallback = (currentSrc: string): string | null =>
  currentSrc === DEFAULT_AVATAR_URL ? null : DEFAULT_AVATAR_URL;
