import Card from './ui/Card.jsx'
import Button from "./ui/Button"
import React from "react"
import './Header.css'
const Heaeder = () => {
    const a = 10
   return (
    <header>
        <Card>
            <ul style={{display: 'flex', justifyContent: 'space-between'}}>
                <li>{a}</li>
                <li>Home</li>
                <li>Product</li>
                <li onClick={( ) => {alert('test')}}>About us</li>
                <li>Contact</li>
                <li><Button id='el1' className= 'headerBtn' onClick = {() => {alert('button')}}>Try for free</Button></li>
            </ul>
        </Card>
    </header>
    )
}

export default Heaeder