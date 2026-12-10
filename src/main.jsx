import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import {MotionConfig} from 'framer-motion'
import {StoreProvider} from './context/Store'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')).render(<BrowserRouter><MotionConfig reducedMotion="user"><StoreProvider><App/></StoreProvider></MotionConfig></BrowserRouter>)
