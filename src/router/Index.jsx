import React from 'react'
import { BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import CardList from '../components/CardList'
import CardDetails from '../components/CardDetails'

export default function Index() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<CardList/>}/>
          <Route path='/product/:id' element={<CardDetails/>}/>
        </Routes>
      </Router>
    </div>
  )
}
