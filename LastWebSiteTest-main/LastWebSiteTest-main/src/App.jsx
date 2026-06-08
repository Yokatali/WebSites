import { useState } from 'react'
import './App.css'
import Header from './jsx/Header.jsx'
import Hero from './jsx/hero.jsx'
import Menu from './jsx/menu.jsx'
import QRSection from './jsx/qrsection.jsx'

function App() {

  return (
    <>
      <Header />
      <Hero />
      <Menu />
      <QRSection />
    </>
  );
}

export default App
