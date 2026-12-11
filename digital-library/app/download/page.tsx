import Link from 'next/link';
import { ArrowLeft, Download, ExternalLink, ShieldCheck, BookOpen } from 'lucide-react';

const allowedHosts = new Set(['www.gutenberg.org','gutenberg.org','aleph.gutenberg.org']);
export default function DownloadPage({ searchParams }: { searchParams: { title?: string; source?: string; url?: string } }) {
  const title = searchParams.title || '公开资源';
  const source = searchParams.source || '原始资源平台';
  let target = '';
  try {
    const parsed = new URL(searchParams.url || '');
    if (parsed.protocol === 'https:' && allowedHosts.has(parsed.hostname)) target = parsed.toString();
  } catch {}
  return <main className="download-page">
    <div className="download-top"><Link href="/" className="back-link"><ArrowLeft size={16}/> 返回图书资源库</Link><span>GLOBAL DIGITAL LIBRARY</span></div>
    <section className="download-panel">
      <div className="download-icon"><BookOpen size={30}/></div>
      <div className="download-kicker">PUBLIC DOMAIN RESOURCE</div>
      <h1>{title}</h1>
      <p className="download-source">资源来源：{source}</p>
      {target ? <><div className="download-status"><ShieldCheck size={17}/> 此资源由公开资源平台提供下载链接。下载将从原始平台开始。</div><a className="download-cta" href={target}><Download size={18}/> 下载 / 获取电子书 <ExternalLink size={15}/></a></> : <div className="download-status">未能验证可用的直接下载链接。请返回书籍详情，前往原始资源平台查看。</div>}
      <p className="download-note">请留意资源来源地的版权规定、开放许可条件及使用条款。本网站不托管此文件。</p>
    </section>
  </main>;
}
