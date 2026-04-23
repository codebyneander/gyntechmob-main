import { Switch, Route, Router as WouterRouter } from 'wouter'
import HomePage from '@/pages/Home'
import PortfolioPage from '@/pages/Portfolio'
import NotFound from '@/pages/not-found'
import WhatsAppButton from '@/components/WhatsAppButton'

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/portfolio" component={PortfolioPage} />
      <Route component={NotFound} />
    </Switch>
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
