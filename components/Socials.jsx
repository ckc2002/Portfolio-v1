import React from 'react'
import Link from 'next/link'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const socials = [
    { icon: <FiGithub />, url: "" },
    { icon: <FiLinkedin />, url: "" },
    { icon: <FiTwitter />, url: "" },
    { icon: <FiMail />, url: "mailto" }
]

const Socials = ({ containerStyles, iconStyles }) => {
    return (
        <div className={containerStyles}>
            {socials.map((social, index) => (
                <Link
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconStyles}
                >
                    {social.icon}
                </Link>
            ))}
        </div>
    )
}

export default Socials