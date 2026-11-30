import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { FaPaperPlane } from "react-icons/fa6"
import { toast } from "react-toastify";

const Contact = () => {
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        "service_afz6vna",
        "template_hjyf94r",
        form.current,
        "BnsZ1KpW0F9Ofi3G6"
      );
      toast.success("Message sent!");
      form.current.reset();
      
    } catch (error) {
      console.log(error);
      toast.error("Failed to send message.");
    }
  };

  return (
    <div id="contact" className="w-[90%] lg:w-[80%] h-auto mx-auto flex flex-col mt-30 text-center scroll-mt-24">
      <h1 className="heading">Contact Me</h1>
      <form ref={form} onSubmit={sendEmail} className="w-full sm:w-[80%] md:w-[70%] lg:w-[60%] flex flex-col items-center gap-2 mx-auto mt-6">
        <div className="w-full flex gap-2">
          <input type="text" name="first_name" placeholder="First Name" className="input" required />
          <input type="text" name="last_name" id="" placeholder="Last Name" className="input" required />
        </div>
        <input type="email" name="email" placeholder="Email" className="input" required />
        <input type="text" name="title" placeholder="Title" className="input" required />
        <textarea name="message" placeholder="Message" rows={6} className="input" required></textarea>
        <button type="submit" className="round-button flex items-center gap-3 mt-4">Send <FaPaperPlane /></button>
      </form>
    </div>
  )
}

export default Contact