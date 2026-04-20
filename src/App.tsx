import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MarketingLayout } from './layout/MarketingLayout'
import { HomePage } from './pages/HomePage'
import { StackHubPage } from './pages/StackHubPage'
import { StackTopicPage } from './pages/StackTopicPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="stack/:topicId" element={<StackTopicPage />} />
          <Route path="stack" element={<StackHubPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
