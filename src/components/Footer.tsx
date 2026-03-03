import WhiteButton from './WhiteButton'
import BlackButton from './BlackButton'

const NAV_LINKS = {
    connect: [
        { label: 'Github', href: '#' },
        { label: 'Instagram', href: '#' },
        { label: 'LinkedIn', href: '#' },
    ],
    services: [
        { label: 'Portraits', href: '#' },
        { label: 'Events', href: '#' },
        { label: 'Commericals', href: '#' },
    ]
}

const LinkGroup = ({ title, links }) => (
    <div className="flex flex-col gap-5">
        <div className="uppercase">{title}</div>
        <div className="flex flex-col gap-1">
            {links.map(({ label, href }) => (
                <a key={label} href={href}>{label}</a>
            ))}
        </div>
    </div>
)

const Footer = () => {
    return (
        // Footer Start
        <footer className='flex justify-between items-center border-t-2 mx-35 py-5'>

            {/* Start Left Side */}
            <div className="flex flex-col gap-5">
                <h3 className='text-4xl'>Let's work together</h3>
                <div className="flex items-center gap-5">
                    <BlackButton text="Start a Project" />
                    <WhiteButton text="Read About Me" />
                </div>
            </div>
            {/* End Left Side */}

            {/* Start Right Side */}
            <div className="flex justify-center items-center gap-10">
                {/* Connect */}
                <LinkGroup title="connect" links={NAV_LINKS.connect} />
                {/* Services */}
                <LinkGroup title="services" links={NAV_LINKS.connect} />
            </div>
            {/* End Right Side */}
        </footer>
        // Footer End
    )
}

export default Footer
