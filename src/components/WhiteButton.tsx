import { Link } from 'react-router'

interface ButtonProps {
    text: string
    to?: string        // internal route e.g. "/Story"
    href?: string      // external URL
    onClick?: () => void
}

const WhiteButton = ({ text, to, href, onClick }: ButtonProps) => {
    const cls = 'px-6 py-3 text-[var(--accent)] border border-[var(--accent)] cursor-pointer inline-block hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-colors duration-200 font-sans'

    if (to) return <Link to={to} className={cls}>{text}</Link>
    if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{text}</a>
    return <button className={cls} onClick={onClick}>{text}</button>
}

export default WhiteButton
