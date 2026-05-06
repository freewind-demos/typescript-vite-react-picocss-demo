// 引入 FC 类型，满足当前仓库 React 组件约定。
import type { FC } from 'react'

// 定义功能卡片的数据结构。
type Feature = {
  title: string
  desc: string
}

// 准备功能卡片数据。
const features: Feature[] = [
  {
    title: '默认样式即成型',
    desc: '只引入 PicoCSS，即可得到排版、表单、按钮、卡片等基础样式。',
  },
  {
    title: '语义化标签友好',
    desc: '主要依赖 article、section、form、table 等原生结构，代码更短。',
  },
  {
    title: '适合快速 Demo',
    desc: '很适合验证页面结构、文案层级、交互草稿，不必先搭样式系统。',
  },
]

// 准备摘要数据。
const stats = [
  { label: '依赖数', value: '1 个 UI CSS 包' },
  { label: '自定义样式', value: '0 行' },
  { label: '场景', value: '文档页 / 表单页 / 管理页原型' },
]

// 声明主页面组件。
export const App: FC = () => {
  return (
    <main className="container">
      {/* 用 header 承载页面开场信息。 */}
      <header>
        {/* 用 hgroup 展示标题与副标题层级。 */}
        <hgroup>
          <h1>PicoCSS Demo</h1>
          <p>React + Vite + PicoCSS，演示默认样式下的常见页面模块。</p>
        </hgroup>
        {/* 用 nav 演示 PicoCSS 的导航默认观感。 */}
        <nav>
          <ul>
            <li><strong>Overview</strong></li>
          </ul>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#form">Form</a></li>
            <li><a href="#table">Table</a></li>
          </ul>
        </nav>
      </header>

      {/* 用 section 拆开内容块，保持语义清晰。 */}
      <section id="features">
        <h2>特点</h2>
        <div className="grid">
          {features.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 用 article 包住数据摘要。 */}
      <section>
        <h2>摘要</h2>
        <article>
          <div className="grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <h3>{stat.label}</h3>
                <p>{stat.value}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* 用表单演示输入控件默认样式。 */}
      <section id="form">
        <h2>表单</h2>
        <form>
          <div className="grid">
            <label>
              姓名
              <input name="name" placeholder="张三" autoComplete="name" />
            </label>
            <label>
              邮箱
              <input name="email" type="email" placeholder="name@example.com" autoComplete="email" />
            </label>
          </div>

          <label>
            需求说明
            <textarea name="message" placeholder="描述你要验证的页面内容"></textarea>
          </label>

          <label>
            <input type="checkbox" name="agree" />
            我确认这里只是 Demo 表单
          </label>

          <button type="submit">提交</button>
        </form>
      </section>

      {/* 用表格演示列表信息展示。 */}
      <section id="table">
        <h2>表格</h2>
        <figure>
          <table>
            <thead>
              <tr>
                <th scope="col">模块</th>
                <th scope="col">作用</th>
                <th scope="col">成本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Typography</td>
                <td>处理标题、正文、列表、引用默认排版</td>
                <td>低</td>
              </tr>
              <tr>
                <td>Form</td>
                <td>处理输入框、按钮、checkbox 等默认观感</td>
                <td>低</td>
              </tr>
              <tr>
                <td>Layout</td>
                <td>通过 container、grid 快速搭基础布局</td>
                <td>低</td>
              </tr>
            </tbody>
          </table>
          <figcaption>适合快速验证页面信息结构。</figcaption>
        </figure>
      </section>
    </main>
  )
}
