
interface ButtonProps {
    text: string
}
const WhiteButton = ({ text }: ButtonProps) => {
    return (
        <button className='px-6 py-3 text-black border border-black'>{text}</button>
    )
}

export default WhiteButton
