import { lazy, Suspense } from 'react'
import { Switch, Route, Router as WouterRouter } from 'wouter'
import HomePage from '@/pages/Home'
import WhatsAppButton from '@/components/WhatsAppButton'

const PortfolioPage = lazy(() => import('@/pages/Portfolio'))
const NotFound = lazy(() => import('@/pages/not-found'))

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/portfolio" component={PortfolioPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  )
}

export default function App() {
  return (
    <WouterRouter>
      <Router />
      <WhatsAppButton />
    </WouterRouter>
  )
}
