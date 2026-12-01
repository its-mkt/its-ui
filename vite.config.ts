import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { hoverOnlyOnPointerDevices } from './build/hoverMedia.ts';

/** 라이브러리 빌드 — dist/index.js (ESM) + dist/style.css. React·아이콘·Radix 는 쓰는 쪽 것을 쓴다 (번들에 넣지 않음) */
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: [hoverOnlyOnPointerDevices] },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rollupOptions: {
      // 쓰는 쪽은 컴포넌트만 import 해도 스타일(글꼴 포함)이 같이 들어온다 — 'its-ui/style.css' 를 따로 부르지 않아도 된다
      output: { banner: "import './style.css';" },
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^lucide-react($|\/)/, /^radix-ui($|\/)/, /^@radix-ui\//],
    },
  },
});
