import React from 'react'
import { MdInventory } from "react-icons/md";
import {Link} from "react-router-dom"
import "./Home.scss"
import heroImg from "../../assets/INVENT-removebg-preview.png"
import { ShowOnLogin, ShowOnLogout } from '../../components/protect/hiddenLink';

const Home = () => {
    return (
        <div className="home">
            <nav className="container --flex-between"> 
            <div className="logo">
                <MdInventory size={35}/>
            </div>

            <ul className="home-links">
                <ShowOnLogout>
                <li>
                    <Link to="/register">Register</Link>
                </li>
                </ShowOnLogout>

                <ShowOnLogout>
                <li>
                    <button className="--btn --btn-primary">

                    <Link to="/login">Login</Link>
                    </button>
                </li>
                </ShowOnLogout>

                <ShowOnLogin>
                <li>
                    <button className="--btn --btn-primary">
                    <Link to="/dashboard">Dashboard</Link>
                    </button>
                </li>
                </ShowOnLogin>
            </ul>
            </nav>
            {/*HERO SECTION*/}
            <section className="container hero">
                <div className="hero-text">
                    <h1> INVENTO </h1>
                    <p>Inventory app to manage products in the warehouse in real time and easy to build your business.</p>
                    <div className="hero-buttons">
                    <button className="--btn --btn-secondary">
                    <Link to="/dashboard">Free trial 1 Month</Link>
                    </button>
                    </div>
                    <div className="--flex-start">
                        <NumberText num="10K" text="Brand Owners"/>
                        <NumberText num="20K" text="Active Users"/>
                    </div>
                </div>

                <div className="hero-image">
                    <img src={heroImg} alt="Inventory"/>
                </div>
            </section>
        </div>
    )
}

const NumberText = ({num, text}) => {
    return (
        <div className="--mr">
            <h3 className="--color-white">{num}</h3>
            <p className="--color-white">{text}</p>
        </div>
    )
}

export default Home;