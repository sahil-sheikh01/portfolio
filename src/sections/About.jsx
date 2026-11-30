import { FaAward } from "react-icons/fa6";
import { FaGraduationCap } from "react-icons/fa6";
const About = () => {
    return (
        <div id="about" className="w-[90%] lg:w-[80%] h-auto mx-auto flex flex-col mt-30 scroll-mt-24">
            <h1 className="heading">About Me</h1>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 my-6">
                <div className="card">
                    <FaAward />
                    <b>Experience</b>
                    <p>Fresher</p>
                </div>
                <div className="card">
                    <FaGraduationCap />
                    <b>Education</b>
                    <p>Full Stack Development <br /> at Dice Academy.</p>
                </div>
            </div>
            <p className="text-center">I'm someone who enjoys building things on the web and turning ideas into reality through code. I love exploring new technologies, experimenting with designs, and figuring out how things work. Currently, I'm growing my skills in full-stack development, building projects, and striving to become a better developer every day.</p>
        </div>
    )
}

export default About