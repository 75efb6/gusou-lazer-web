import i18next from 'i18next';
import type { i18n as I18nInstance } from 'i18next';

export type TranslationOptions = { [key: string]: unknown } | undefined;

/**
 * 应用自己创建的 i18next 实例（`createAppI18n`）。
 *
 * 全局 `i18next` 默认实例并不会被 init——应用用的是 `createInstance()` 出来的
 * 私有实例，通过 `I18nextProvider` 下发。工具函数拿不到 hook，只能靠这里登记的
 * 实例取词，否则会退化成把裸 key 直接抛给用户。
 */
let activeInstance: I18nInstance | typeof i18next | null = null;

export const registerI18nInstance = (instance: I18nInstance): void => {
  activeInstance = instance;
};

/**
 * 在 useTranslation() 钩子无法使用的情况下进行本地化
 * @param key 字符串键
 * @param options 本地化参数
 */
export function t(key: string, options?: TranslationOptions): string {
  const instance = activeInstance ?? i18next;
  if (instance?.isInitialized) {
    try {
      return String(instance.t(key, options as never));
    } catch {
      return key;
    }
  }
  return key;
}
