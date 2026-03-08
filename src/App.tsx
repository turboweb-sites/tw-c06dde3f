import { Switch, Route } from 'wouter'
import Home from './pages/Home'
import Reviews from './pages/Reviews'

export default function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/reviews" component={Reviews} />
    </Switch>
  )
}
