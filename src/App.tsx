import { useState } from 'react'
export function App() {
  const [title, setTitle] = useState('todo')
  return (
    <main>
      <h1>{title}</h1>
      <button onClick={() => setTitle('updated')}>rename</button>
    </main>
  )
}
