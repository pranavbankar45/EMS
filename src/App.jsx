import React from 'react'
import Login from './components/Auth/Login'
import EmployeeDashbaord from './components/Dashboard/EmployeeDashbaord'
// import LOG from './components/Auth/LOG'
const App = () => {
  return (
    <div className='inline-block'> 
      <Login />
      <EmployeeDashbaord />
    </div>
  )
}

export default App
