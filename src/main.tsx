import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: {children: React.ReactNode}) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      return <div style={{padding:'2rem',textAlign:'center',color:'#e7e7e7',background:'#0d0d0d',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div><h1 style={{fontSize:'1.5rem',marginBottom:'1rem'}}>Something went wrong</h1><button onClick={()=>window.location.reload()} style={{padding:'0.5rem 1.5rem',background:'#d78232',border:'none',borderRadius:'4px',color:'#fff',cursor:'pointer'}}>Reload</button></div>
      </div>
    }
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
