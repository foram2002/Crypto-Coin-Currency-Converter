import React, { useContext } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import arrow_icon from '../../assets/arrow_icon.png'
import { CoinContext } from '../../context/CoinContext'
import {Link } from 'react-router-dom'

const Navbar = () => {
  const { setCurrency, currency, supportedCurrencies } = useContext(CoinContext)

  const CurrencyHandler = (e) => {
    const selected = e.target.value;
    setCurrency(selected);
  }

  return (
    <div className='navbar'>
      <Link to={'/ '}>
        <img src={logo} alt="" className='logo' />
        </Link>
        <ul>
           <Link to={'/ '}><li>Home</li></Link> 
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>

        <div className="nav-right">
            <select name="" id="" onChange={CurrencyHandler} value={currency.name}>
                {supportedCurrencies.map((cur, index) => (
                    <option key={index} value={cur}>{cur}</option> 
                ))}
            </select>
            <button>Sign up</button><img src={arrow_icon} alt="" />
        </div>
      
    </div>
  )
}

export default Navbar