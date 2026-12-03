import { NativeModule, requireNativeModule } from 'expo';
import { Platform } from 'react-native';

declare class ShareReceiverModule extends NativeModule<{}> {
  takeSharedText(): string | null;
  takeSharedTitle(): string | null;
}

// 原生侧只有 Android 实现（expo-module.config.json platforms: ["android"]），
// 所以 requireNativeModule 必须按平台惰性：放在模块顶层的话，iOS 上 App.tsx 一 import
// 就抛 Cannot find native module，启动即崩。iOS 的分享接收要靠 Share Extension（另一个
// 工程），在那之前 iOS 退化为「没有分享内容」，App 照常启动。
const native =
  Platform.OS === 'android' ? requireNativeModule<ShareReceiverModule>('ShareReceiver') : null;

const ShareReceiver = {
  takeSharedText: (): string | null => native?.takeSharedText() ?? null,
  takeSharedTitle: (): string | null => native?.takeSharedTitle() ?? null,
};

export default ShareReceiver;
