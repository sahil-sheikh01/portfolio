import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6"

const Footer = () => {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row justify-between items-center px-6 sm:px-12 py-3 sm:py-6 mt-30 border-t border-(--secondary-color)/30">
        <p className="text-center">&copy; Portfolio 2026, All Rights Reserved.</p>
        <div className="flex gap-3">
            <a href="https://github.com/sahil-sheikh01" target="_blank" rel="noopener noreferrer">
                <FaGithub size={20} className="hover-effect" />
            </a>
            <a href="https://www.linkedin.com/in/sahil-sheikh01/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={20} className="hover-effect" />
            </a>
            <a href="https://www.instagram.com/sxhil_sheikh01/" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={20} className="hover-effect" />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&to=sxhilsheikh01@gmail.com" target="_blank" rel="noopener noreferrer" >
                <FaEnvelope size={20} className="hover-effect" />
            </a>
        </div>
    </div>
  )
}

export default Footer