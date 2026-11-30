import { useState } from "react";
import { miniProjects } from "../assets/assets"
import { FiExternalLink, FiGithub } from "react-icons/fi";

const MiniProjects = () => {

    const [showDescription, setShowDescription] = useState({});
    const [visibleProjects, setVisibleProjects] = useState(3);

    return (
        <div id="miniProjects" className="w-[90%] xl:w-[80%] h-auto mx-auto flex flex-col mt-30">
            <h1 className="heading">Mini Projects</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-auto my-6 gap-x-6 gap-y-12">
                {
                    miniProjects.slice(0, visibleProjects).map((project, index) => (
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
            <div className="flex justify-center">
                <button onClick={() => {
                    if (visibleProjects >= miniProjects.length) {
                        setVisibleProjects(3);
                    } else {
                        setVisibleProjects(prev => prev + 3)
                    }
                }}
                    className="round-button"
                >{visibleProjects < miniProjects.length ? "Show More" : "Collapse"}</button>
            </div>
        </div>
    )
}

export default MiniProjects