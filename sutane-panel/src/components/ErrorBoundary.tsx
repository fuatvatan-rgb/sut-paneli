import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { error: Error | null }

/** Catches render crashes so the UI never dies as a blank white screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Sütane panel hatası:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          background: '#f7f3eb',
          fontFamily: 'DM Sans, system-ui, sans-serif',
          color: '#1a221c',
        }}
      >
        <div
          style={{
            maxWidth: 480,
            background: '#fff',
            border: '1px solid #d9e0d9',
            borderRadius: 14,
            padding: 24,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: '#1f7a3a' }}>
            SÜTANE · PATRON PANELİ
          </div>
          <h1 style={{ margin: '8px 0 10px', fontSize: 22 }}>Bir hata oluştu</h1>
          <p style={{ margin: '0 0 12px', color: '#5f6b63', fontSize: 14, lineHeight: 1.5 }}>
            Sayfa çöktü. Aşağıdaki mesajı kaydedip sayfayı yenileyin. Geliştirici konsolu (F12)
            ek ayrıntı gösterir.
          </p>
          <pre
            style={{
              margin: 0,
              padding: 12,
              background: '#163024',
              color: '#e8f5ec',
              borderRadius: 8,
              fontSize: 12,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {this.state.error.message}
          </pre>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              marginTop: 16,
              background: '#1f7a3a',
              color: '#fff',
              border: 0,
              borderRadius: 8,
              padding: '10px 16px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Sayfayı yenile
          </button>
        </div>
      </div>
    )
  }
}
