import Footer from './components/Footer'
import LinkCard from './components/LinkCard'

interface ExperienceItem {
    position: string
    organization: string
    year: string
    description: string
}

const EXPERIENCE_DATA: ExperienceItem[] = [
    {
        position: "Photographer, Videographer, etc.",
        organization: "MFU Photoclub",
        year: "2025 - Present",
        description: "sagittis lobortis massa, in semper mi fringilla vitae. In vel commodo eros. Ut nec ipsum condimentum, varius ipsum a, viverra lorem. Cras in sem et diam posuere suscipit. sagittis lobortis massa, in semper mi fringilla vitae. In vel commodo eros. Ut nec ipsum condimentum, varius ipsum a, viverra lorem. Cras in sem et diam posuere suscipit."
    },

    {
        position: "Media Production Committee Member",
        organization: "Myanmar Students' Association - MFU",
        year: "2026 - Present",
        description: "sagittis lobortis massa, in semper mi fringilla vitae. In vel commodo eros. Ut nec ipsum condimentum, varius ipsum a, viverra lorem. Cras in sem et diam posuere suscipit. sagittis lobortis massa, in semper mi fringilla vitae. In vel commodo eros. Ut nec ipsum condimentum, varius ipsum a, viverra lorem. Cras in sem et diam posuere suscipit."
    },
]

const FREELANCE_DATA: ExperienceItem[] = [
    {
        organization: "International Students Club - MFU",
        position: "Event Photographer",
        year: "January 16, 2026",
        description: "Invited to document the students' orientation event, capturing candid moments of new students, group activities, and keynote presentations. Delivered a comprehensive photo collection that showcased the energy and spirit of the orientation program."
    },
]

const ExperienceCard = ({ position, organization, year, description }: ExperienceItem) =>
    <article className='border-b-2 p-5 flex flex-col gap-5'>
        <div>
            <div className='flex items-center gap-10'>
                <h3 className='text-2xl'>{position}</h3>
                <p className='text-gray-400'>{organization}</p>
            </div>
            <time className='text-gray-400 text-sm'>{year}</time>
        </div>

        <p>
            {description}
        </p>
    </article>

const Story = () => {
    return (
        <main className='flex flex-col gap-15'>
            <header className='mx-35 flex flex-col justify-center items-center gap-15'>
                <h1 className='text-7xl text-center'>
                    <span className='text-gray-400'>About me,</span> a
                    <br />
                    Photographer living
                    <br />
                    in Thailand.
                </h1>

                <p className='text-center text-lg'>
                    Capturing life's fleeting moments through my lens, I specialize in creating vivid narratives that blend Thailand's rich cultural tapestry with contemporary visual storytelling. With over 8 years of experience, I've had the privilege of working with diverse clients, from local businesses to international brands, always striving to capture the essence of every moment.
                </p>

                <figure>
                    <img src="/Date3.jpg" className='w-full h-[750px] object-cover' alt="" />
                </figure>
            </header>

            <section className='mx-35 flex flex-col gap-10'>
                <section>
                    <h2 className='text-4xl'>My Experience</h2>
                    <div className='flex flex-col gap-10'>
                        {EXPERIENCE_DATA.map((item) => (
                            <ExperienceCard key={item.position} {...item} />
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className='text-4xl'>Freelance Journey</h2>
                    {FREELANCE_DATA.map((item) => (
                        <ExperienceCard key={item.position} {...item} />
                    ))}
                </section>
            </section>
            <LinkCard />
            <Footer />
        </main>
    )
}
export default Story
