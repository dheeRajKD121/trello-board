

import {BrowserRouter, Routes,Route} from 'react-router'
import Auth from './screens/Auth'
import Board from './screens/Board'
import Dashboard from './screens/Dashboard'

export default function App(){

  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/signin' element ={<Auth/>} />
      <Route path='/board/boardId' element ={<Board/>} />
      <Route path='/dashboard' element ={<Dashboard/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}