import character from '../assets/character.webp'

const Hero = () => {
  return (
    <div id="home" className="w-[90%] lg:w-[80%] mx-auto flex flex-col-reverse md:flex-row gap-3 justify-center mt-30 scroll-mt-32">
      <div className='animate-slide-right flex flex-col gap-4 justify-center items-start'>
        <div className='mt-4 md:mt-0 flex flex-col gap-2'>
          <h1 className="font-body text-muted-gray text-3xl md:text-4xl lg:text-5xl">Hey, I'm</h1>
          <h1 className="font-body text-4xl md:text-5xl lg:text-6xl">Sahil Sheikh</h1>
        </div>
        <div>
          <h2 className="font-heading font-semibold text-3xl md:text-4xl lg:text-5xl">An aspiring full-stack developer</h2>
          <h3 className="font-body text-muted-gray font-normal text-lg md:text-xl lg:text-2xl">based in India</h3>
        </div>
        <p className="font-body text-muted-gray">I started with HTML, CSS, and JavaScript, and now <br /> I'm building applications with the MERN stack.</p>
        <a href="#projects">
          <button className="round-button">View Projects →</button>
        </a>
      </div>

      <div className='animate-slide-left'>
        <img src={character} className='rounded-2xl' />
      </div>
    </div>
  )
}

export default Hero