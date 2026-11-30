import { DiVisualstudio } from "react-icons/di"
import { SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiNodedotjs, SiReact, SiRender, SiTailwindcss, SiVercel } from "react-icons/si"

const TechStack = () => {
    return (
        <div id="techStack" className="w-[90%] lg:w-[80%] h-auto mx-auto flex flex-col mt-30 scroll-mt-24">
            <h1 className="heading">Tech Stack</h1>
            <div className="w-full md:w-fit mx-auto grid grid-cols-1 sm:grid-cols-2 justify-items-center gap-4 mt-6">
                <div className="card gap-3">
                    <b>Frontend</b>
                    <div className="flex gap-3">
                        <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">
                            <SiHtml5 color="#E34F26" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank" rel="noopener noreferrer">
                            <SiCss color="#1572B6" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer">
                            <SiJavascript color="#F7DF1E" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">
                            <SiReact color="#61DAFB" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer">
                            <SiTailwindcss color="#06B6D4" size={30} className="hover-effect cursor-pointer" />
                        </a>
                    </div>
                </div>
                <div className="card gap-3">
                    <b>Backend</b>
                    <div className="flex gap-3">
                        <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">
                            <SiNodedotjs color="#5FA04E" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://expressjs.com/" target="_blank" rel="noopener noreferrer">
                            <SiExpress color="var(--secondary-color)" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://www.mongodb.com/" target="_blank" rel="noopener noreferrer">
                            <SiMongodb color="#47A248" size={30} className="hover-effect cursor-pointer" />
                        </a>
                    </div>
                </div>
                <div className="card gap-3">
                    <b>Tools</b>
                    <div className="flex gap-3">
                        <a href="https://git-scm.com/" target="_blank" rel="noopener noreferrer">
                            <SiGit color="#F05032" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
                            <SiGithub color="var(--secondary-color)" size={30} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">
                            <DiVisualstudio color="#007ACC" size={30} className="hover-effect cursor-pointer" />
                        </a>
                    </div>
                </div>
                <div className="card gap-3">
                    <b>Deployment</b>
                    <div className="flex gap-3">
                        <a href="https://vercel.com/" target="_blank" rel="noopener noreferrer">
                            <SiVercel color="var(--secondary-color)" size={25} className="hover-effect cursor-pointer" />
                        </a>
                        <a href="https://render.com/" target="_blank" rel="noopener noreferrer">
                            <SiRender color="var(--secondary-color)" size={24} className="hover-effect cursor-pointer" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TechStack