import { createBrowserRouter } from 'react-router'
import RootLayout from '../layouts/RootLayout'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: '*',
          element: <NotFound />
        }
      ]
    }
  ],
  {
    basename: import.meta.env.BASE_URL
  }
)
