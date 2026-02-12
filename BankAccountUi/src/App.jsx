import React from 'react'
import DashBoard from './components/DashBoard'
import { Route, Routes } from 'react-router-dom'
import AddAccount from './components/AddAccount'
import ViewAccountById from './components/ViewAccountById'
import Home from './components/header/Home'
import UpdateAccountById from './components/UpdateAccountById'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<DashBoard />}>
          <Route path='/home' element={<Home />} />
          <Route path='/addaccount' element={<AddAccount />} />
          <Route path='/viewaccount' element={<ViewAccountById />} />
          <Route path='/updateaccount/:id' element={<UpdateAccountById />} />


        </Route>
      </Routes>

    </>
  )
}

export default App