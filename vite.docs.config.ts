import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { hoverOnlyOnPointerDevices } from './build/hoverMedia.ts';

/** 문서 사이트 — docs/ 를 src/ 의 컴포넌트로 바로 그린다. 배포 주소: GitHub Pages /its-ui/ */
export default defineConfig(({ command }) => ({
  root: 'docs',
  base: command === 'build' ? '/its-ui/' : '/',
  plugins: [react()],
  css: {
    postcss: { plugins: [hoverOnlyOnPointerDevices] },
  },
  build: {
    outDir: '../docs-dist',
    emptyOutDir: true,
  },
  // 로컬 개발 서버 포트 규칙: 5000 = its-ui (사용자 지정 2026-12-01, 전역 포트 규칙 표)
  server: { port: 5000, strictPort: true },
  preview: { port: 5000, strictPort: true },
}));
