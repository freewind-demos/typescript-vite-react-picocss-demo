// 引入 React 挂载能力。
import ReactDOM from 'react-dom/client'
// 引入 PicoCSS 默认样式文件。
import '@picocss/pico/css/pico.min.css'
// 引入页面主组件。
import { App } from './App'

// 找到根节点并渲染应用。
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<App />)
