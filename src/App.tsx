import { Route, Routes } from 'react-router-dom'
import { FlowPage } from './components/FlowPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<FlowPage />} />
      <Route path="/gate/:gateId" element={<FlowPage />} />
    </Routes>
  )
}

export default App
