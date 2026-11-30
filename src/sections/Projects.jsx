import { useState } from "react"
import { projects } from "../assets/assets.js"
import { FiExternalLink, FiGithub } from "react-icons/fi"

const Projects = () => {

    const [showDescription, setShowDescription] = useState({});

    return (
        <div id="projects" className="w-[90%] xl:w-[80%] h-auto mx-auto flex flex-col mt-30 scroll-mt-24">
            <h1 className="heading">Featured Projects</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-auto mt-6 gap-6">
                {
                    projects.map((project, index) => (
                        <div key={index} className="flex flex-col border border-(--secondary-color)/30 rounded-2xl">
                            <img src={project.image} className="rounded-2xl" />
                            <div className="flex flex-col gap-4 p-4">
                                <div>
                                    <p className="font-heading text-2xl">{project.name}</p>
                                    <p className={`text-gray-600 ${showDescription[project.id] ? "" : "line-clamp-2"}`}>{project.description}</p>
                                    <button
                                        onClick={() => setShowDescription((prev => ({
                                            ...prev,
                                            [project.id]: !prev[project.id]
                                        }))
                                        )}
                                        className="text-sm cursor-pointer">
                                        {
                                            showDescription[project.id] ? "Show less" : "Show more"
                                        }
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    {
                                        project.tags.map((tag, index) => (
                                            <span key={index} className="bg-transparent border border-(--secondary-color)/30 px-3 py-1.5 rounded-3xl">{tag}</span>
                                        ))
                                    }
                                </div>
                                <div className="flex gap-3">
                                    <a href={project.sourceCode} target="_blank" rel="noopener noreferrer" className="flat-button">
                                        Source Code
                                        <FiGithub />
                                    </a>
                                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flat-button">
                                        Live Demo
                                        <FiExternalLink />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Projects