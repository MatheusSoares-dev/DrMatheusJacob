gsap.registerPlugin(ScrollTrigger, SplitText)

const letraHero = new SplitText(".text-hero h2",
    {
        type: "words",
        wordsClass: "letrasHero"
    }
)