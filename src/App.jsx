import {Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Table from './components/Table'
import ComplaintDetails from './components/ComplaintDetails'
import Dashboard from './components/Dashboard'
import EditForm from './components/EditForm'
function App() {

  return (
    <Routes>
        <Route path='/'  element = {<Home />} />
        <Route path='/table' element = {<Table />}/>
        <Route path='/view/' element = {<ComplaintDetails />}/>
        <Route path='/view/:id' element = {<ComplaintDetails />}/>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/form/:id" element={<EditForm />} />
    </Routes>
  )
}

export default App