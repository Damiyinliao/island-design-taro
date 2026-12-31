const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { createApp } = require('vue')
const createResolver = require('@h.w./island-design-taro/resolver').default

// 这里只检查包入口和 Vue 注册。Node 环境没有小程序构建时注入的 Taro 宏。
const taro = require.resolve('@tarojs/taro')
require.cache[taro] = { id: taro, filename: taro, loaded: true, exports: {} }
const library = require('@h.w./island-design-taro')
const app = createApp({})
app.use(library.default)

const resolver = createResolver()
const manualStyle = createResolver({ importStyle: false })
const style = require.resolve('@h.w./island-design-taro/style.css')
const directories = fs.readdirSync(path.join(__dirname, '../src/components'), { withFileTypes: true })
  .filter(entry => entry.isDirectory() && entry.name.startsWith('island-'))
  .map(entry => entry.name)

assert.deepEqual(library.componentList.map(item => item.path).sort(), directories.sort())
assert.equal(new Set(library.componentList.map(item => item.name)).size, directories.length)
assert.equal(resolver.resolve('OceanNavbar'), undefined)
assert.ok(fs.statSync(style).size > 0)
assert.doesNotMatch(fs.readFileSync(style, 'utf8'), /\dpx\b/i, 'Use rpx for 750-wide design dimensions')

for (const { name, path: slug, component } of library.componentList) {
  const from = '@h.w./island-design-taro/components/' + slug
  const entry = require(from)
  assert.equal(component.name, name)
  assert.equal(library[name], component)
  assert.equal(app.component(name), component)
  assert.equal(entry.default, component)
  assert.equal(entry[name], component)
  assert.deepEqual(resolver.resolve(name), { name, from, sideEffects: '@h.w./island-design-taro/style.css' })
  assert.equal(manualStyle.resolve(name).sideEffects, undefined)
  assert.equal(require.resolve(from + '/style.css'), style)
  const dir = path.dirname(require.resolve(from))
  for (const file of ['index.js', 'index.d.ts']) {
    assert.ok(fs.statSync(path.join(dir, file)).size > 0, slug + '/' + file)
  }
}

console.log('Verified exports, styles, resolver and Vue registration for ' + directories.length + ' components.')
