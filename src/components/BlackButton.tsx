interface ButtonProps {
    text: string
}

const BlackButton = ({ text }: ButtonProps) => {
    return (
        <button className='px-6 py-3 bg-black text-white'>{text}</button>
    )
}

export default BlackButton
