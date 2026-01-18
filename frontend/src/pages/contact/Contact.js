import React, { useState } from 'react'
import "./Contact.scss"
import Card from '../../components/card/Card'
import { IoCall } from "react-icons/io5";
import { MdAttachEmail } from "react-icons/md";
import { FaMapLocation } from "react-icons/fa6";
import { toast } from 'react-toastify';
import { BACKEND_URL } from '../../services/authService';
import axios from 'axios';



const Contact = () => {
    const [subject, setSubject] = useState("")
    const [message, setMessage] = useState("")
    const data = {
        subject,
        message
    }

    const sendEmail = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(`${BACKEND_URL}/api/contactus`, data)
            setSubject("")
            setMessage("")
            toast.success(response.data.message)

        } catch (error) {
            toast.error(error.message)
        }
    }

    return <div className="contact">
        <h3 className="--mt">Contact us</h3>
        <div className="section">
            <form onSubmit={sendEmail}>
                <Card cardClass="card">
                    <label>Subject</label>
                    <input type="text" name="subject" placeholder="Subject" required value={subject} onChange={(e) => setSubject(e.target.value)}/>
                    <label>Message</label>
                    <textarea cols="30" rows="10" name="message" required value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                    <button className="--btn --btn-primary">Send Message</button>
                </Card>
            </form>

            <div className="details">
                <Card cardClass="card2">
                    <h3>Our Contact Information</h3>
                    <p>Fill the form or contact us </p>

                    <div className="icons">
                        <span>
                            <IoCall />
                            <p>+212619360658</p>
                        </span>
                        <span>
                            <MdAttachEmail />
                            <p>support@invento.com</p>
                        </span>
                        <span>
                            <FaMapLocation />
                            <p>Tetouan, Morocco</p>
                        </span>
                    </div>

                </Card>
            </div>

        </div>

    </div>
}

export default Contact