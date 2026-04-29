import { createBrowserRouter } from 'react-router'
import Login from './pages/login/login'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '*',
    element: <p>this is a catch all page</p>,
  },
])

export { router }
