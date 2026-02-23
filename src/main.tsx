import ReactDOM from 'react-dom/client'
import App from './App.tsx'
// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
import { TaskProvider } from './context/TaskContext.tsx'
import { ToastProvider } from './context/ToastContext.tsx'

const appElement = document.getElementById('app')

if (!appElement) {
  throw new Error('App element not found')
}

ReactDOM.createRoot(appElement).render(
  <ToastProvider>
    <TaskProvider>
      <App />
    </TaskProvider>
  </ToastProvider>
)
