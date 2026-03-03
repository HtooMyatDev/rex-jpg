import { Link, useLocation } from 'react-router'

const NavBar = () => {
    const location = useLocation()

    const isActive = (path: string) => {
        if (path === '/') {
            return location.pathname === '/' || location.pathname === '/Home'
        }
        return location.pathname === path
    }


    const navItems = [
        { path: '/Home', label: 'Home' },
        { path: '/Gallery', label: 'Gallery' },
        { path: '/Story', label: 'Story' },
        { path: '/Contact', label: 'Contact' },
    ]

    return (
        <nav className="w-full flex justify-center p-5 sticky top-5 z-50">
            <div className="flex border rounded divide-x-2 divide-dotted overflow-hidden bg-white/70 backdrop-blur-sm ">
                {navItems.map((item) => (
                    <Link to={item.path} key={item.path}
                        className='px-10 py-4 flex justify-center items-center gap-4 '>
                        <div className={`w-2 h-2 border ${isActive(item.path) ? 'bg-black' : 'bg-white'}`}></div>
                        <div className="">{item.label}</div>
                    </Link>
                ))}
            </div>
        </nav >
    )
}

export default NavBar
