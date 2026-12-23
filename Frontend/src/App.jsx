import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'

import Rooms from './pages/Rooms'
import Gallery from './pages/Gallery'
import Hall from './pages/Hall'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Register from './pages/Register'
import Login from './pages/Login'
import BookRoom from './pages/BookRoom'
import BookingConfirmed from './pages/BookingConfirmed'
import FindBooking from './pages/FindBooking'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'
import Admin from './pages/Admin'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/rooms' element={<Rooms/>} />
        <Route path='/gallery' element={<Gallery/>} />
        <Route path='/halls' element={<Hall/>} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/book/:id' element={<BookRoom />} />
        <Route path='/find-booking' element={<FindBooking />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/booking-confirmed' element={<BookingConfirmed />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='*' element={<NotFound />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login/> } />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
