import React from 'react'

interface ErrorBoundaryState {
  hasError: boolean
  message?: string
}

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) }
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    // Optionally log to an error reporting service
    // console.error('ErrorBoundary caught', error, info)
  }

  handleReset = () => {
    try {
      // Clear Durable app localStorage keys that might be corrupted
      localStorage.removeItem('durable:userProfile')
      localStorage.removeItem('durable:tests')
      localStorage.removeItem('durable:trainingLog')
    } catch {}
    location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '1rem' }}>
          <h1>Something went wrong</h1>
          <p style={{ color: '#555' }}>{this.state.message || 'An unexpected error occurred.'}</p>
          <button onClick={this.handleReset} style={{
            appearance: 'none', border: 'none', borderRadius: 12, background: '#111827', color: 'white',
            padding: '0.75rem 1.25rem', fontSize: '1rem', fontWeight: 600,
          }}>Reset Durable</button>
        </div>
      )
    }
    return this.props.children
  }
} 