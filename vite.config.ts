import { catalog } from './src/catalog'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { defineConfig } from 'vite'

const taroElements = [
  'view',
  'image',
  'text',
  'button',
  'block',
  'scroll-view',
  'swiper',
  'swiper-item',
  'map',
  'canvas',
  'input',
  'grid-view',
]

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => taroElements.includes(tag),
        },
      },
    }),
    dts({
      entryRoot: 'src',
      tsconfigPath: './tsconfig.json',
      copyDtsFiles: true,
      // Keep `index.vue.d.ts` separate from the public `index.d.ts` wrapper.
      // Flattening both names makes vite-plugin-dts concatenate incompatible declarations.
      cleanVueFileName: false,
    }),
  ],
  build: {
    minify: false,
    target: 'es2015',
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        'component-list': resolve(__dirname, 'src/component-list.ts'),
        resolver: resolve(__dirname, 'src/resolver.ts'),
        ...Object.fromEntries(
          catalog.map(({ path }) => [
            'components/' + path + '/index',
            resolve(__dirname, 'src/components', path, 'index.ts'),
          ])
        ),
      },
      formats: ['es', 'cjs'],
      cssFileName: 'style',
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['vue', '@tarojs/taro', '@tarojs/components'],
      output: {
        exports: 'named',
      },
    },
  },
})
