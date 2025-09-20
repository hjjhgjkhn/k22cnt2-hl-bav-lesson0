import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import BavNavBar from './components/BavNavBar'
import BavHome from './pages/BavHome'
import BavAbout from './pages/BavAbout'
import BavContact from './pages/BavContact'
import BavProduct from './pages/BavProduct'
import BavProductDetail from './pages/BavProductDetail'
import BavNotFound from './pages/BavNotFound'

export default function BavApp() {
  return (
    <div className='container border'>
        <h1>React Route - Demo [Vuong ]</h1>
        <hr/>
        <BrowserRouter>
            <BavNavBar />
            <Routes>
                <Route path='/' element={<BavHome />} />
                <Route path='/about' element = {<BavAbout />} />
                <Route path='/contact' element = {<BavContact />} />

                {/* Nested route  */}
                <Route path='/products' element = {<BavProduct />} >
                  <Route path=":id" element = {<BavProductDetail />} />
                </Route>

                {/* 404 page  */}
                <Route path='*' element = {<BavNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}