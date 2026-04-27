import { Button } from '@/ui/button'
import { Card } from '@/ui/card'
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Card>
      <Button>Start</Button>
    </Card>
  )
}

export default App
