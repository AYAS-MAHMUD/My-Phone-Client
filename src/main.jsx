import { Children, Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter,RouterProvider } from 'react-router'
import Users from './component/Users.jsx'
import UserDetail from './component/UserDetail.jsx'
import UpdateUser from './component/UpdateUser.jsx'

const router = createBrowserRouter([
  {
    path : '/',
    element : <App/>
  },
  {
    path : 'users/:id',
    loader : ({params})=> fetch(`http://localhost:3000/users/${params.id}`),
    element : <UserDetail/>
  },
  {
    path : 'update/:id',
    loader : ({params})=> fetch(`http://localhost:3000/users/${params.id}`),
    element : <UpdateUser/>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* <App/> */}
  </StrictMode>,
)
