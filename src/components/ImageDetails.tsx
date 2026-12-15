import Footer from './Footer'
import BlackButton from './BlackButton'

interface ImageDetailsProp {
    href: string
    header: string
    description: string
    category: string
}

const ImagePreview = ({ href, header, category }: Pick<ImageDetailsProp, 'href' | 'header' | 'category'>) => (
    <div className="flex flex-col justify-center items-start h-fit w-full md:w-auto">
        <img src={href} alt={header} className='w-full md:w-auto md:max-w-md lg:max-w-lg object-cover' />
    <span className='h-full text-xs sm:text-sm text-[var(--accent)] mt-2 font-mono uppercase tracking-widest'>{category}</span>
    </div>
)

const Description = ({ text }: { text: string }) => (
    <div className='flex flex-col gap-3'>
        {text.split('\n').map((line, i) => (
            <p className='text-sm text-[var(--text-secondary)] leading-relaxed max-w-prose font-sans' key={i}>{line}</p>
        ))}
    </div>
)

const ImageDetails = ({ href, header, description, category }: ImageDetailsProp) => (
    <div>
        <section className='flex flex-col md:flex-row justify-center items-start gap-8 md:gap-10 lg:gap-16 px-6 sm:px-10 md:px-20 lg:mx-35 my-12 sm:my-20 md:my-28 lg:my-35'>
            <ImagePreview href={href} header={header} category={category} />
            <div className="flex flex-col justify-start gap-4 sm:gap-5 w-full md:max-w-sm lg:max-w-md">
                <h2 className="text-2xl sm:text-3xl text-[var(--text)]">{header}</h2>
                <Description text={description} />
                <BlackButton text="Back to Gallery" to="/Gallery" />
            </div>
        </section>
        <Footer />
    </div>
)

export default ImageDetails
