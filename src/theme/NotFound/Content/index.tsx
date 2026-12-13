import React from 'react';
import Link from '@docusaurus/Link';

export default function NotFoundContent() {
  return (
    <main className="container margin-vert--xl text--center">
      <img src="/peek-dark.svg" width="84" height="91" alt="" />
      <h1>404 · 找不到这篇文档</h1>
      <p>链接可能已经失效，或文档已移到其他位置。</p>
      <Link className="button button--primary" to="/">返回文档首页</Link>
      <Link className="button button--link" to="https://oscarstudio.cn/#explore">去找工具 ↗</Link>
    </main>
  );
}
