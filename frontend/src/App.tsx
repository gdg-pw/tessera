import { useEffect, useState } from 'react'
import { init } from '@octobit-dev/lib'

type Status = 'loading' | 'ready' | 'error'

const statusText: Record<Status, string> = {
  loading: 'Ładowanie…',
  ready: 'octo-lib działa',
  error: 'Nie udało się wczytać octo-lib',
}

function App() {
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    init().then(
      () => setStatus('ready'),
      (error: unknown) => {
        console.error(error)
        setStatus('error')
      },
    )
  }, [])

  return (
    <main>
      <h1>Tessera</h1>
      <p>{statusText[status]}</p>
    </main>
  )
}

export default App
