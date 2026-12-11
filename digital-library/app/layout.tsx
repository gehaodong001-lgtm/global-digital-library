import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '图书资源库 · Global Digital Library',
  description: '搜索全球开放图书、学术资料与数字馆藏。',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
