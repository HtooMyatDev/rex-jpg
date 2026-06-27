import WhiteButton from './WhiteButton'
import BlackButton from './BlackButton'

const NAV_LINKS = {
    connect: [
        { label: 'Github', href: 'https://www.github.com/HtooMyatDev', target: '_blank' },
        { label: 'Instagram', href: 'https://www.instagram.com/itshtunyk/', target: '_blank' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/htoo-myat-aung-609997310/', target: '_blank' },
    ],
    services: [
        { label: 'Portraits', href: '/Services' },
        { label: 'Events', href: '/Services' },
        { label: 'Commercials', href: '/Services' },
    ]
}

const LinkGroup = ({ title, links }: { title: string, links: { label: string, href: string, target?: string }[] }) => (
    <div className="flex flex-col gap-4 sm:gap-5">
        <div className="uppercase text-xs tracking-widest text-[var(--accent)] font-sans">{title}</div>
        <div className="flex flex-col gap-1">
            {links.map(({ label, href, target }) => (
                <a key={label} href={href} target={target} className='font-sans text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors'>{label}</a>
            ))}
        </div>
    </div>
)

const Footer = () => {
    return (
        <footer className='flex flex-col md:flex-row justify-between items-start gap-10 md:gap-0 border-t-2 border-[var(--border)] px-6 sm:px-10 md:px-20 lg:mx-35 py-8 sm:py-10 md:py-5'>

            {/* Left Side */}
            <div className="flex flex-col gap-5">
                <h3 className='text-3xl sm:text-4xl text-[var(--text)]'>Let's work together</h3>
                <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                    <BlackButton text="Start a Project" to="/Contact" />
                    <WhiteButton text="Read About Me" to="/Story" />
                </div>
            </div>

            {/* Right Side */}
            <div className="flex justify-start md:justify-center items-center gap-8 sm:gap-10">
                <LinkGroup title="connect" links={NAV_LINKS.connect} />
                <LinkGroup title="services" links={NAV_LINKS.services} />
            </div>
        </footer>
    )
}

export default Footer
