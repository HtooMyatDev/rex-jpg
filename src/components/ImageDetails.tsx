import Footer from './Footer'
import BlackButton from './BlackButton'

interface ImageDetailsProp {
    href: string
    header: string
    description: string
    category: string
}

const ImagePreview = ({ href, header, category }: Pick<ImageDetailsProp, 'href' | 'header' | 'category'>) => (
    <div className="flex flex-col justify-center items-start h-fit">
        <img src={href} alt={header} className='w-3xl' />
        <span className='h-full'>{category}</span>
    </div>
)

const Description = ({ text }: { text: string }) => (
    <div>
        {text.split('\n').map((line, i) => (
            <p className='text-sm text-gray-600 leading-relaxed max-w-prose' key={i}>{line}</p>
        ))}
    </div>
)

const ImageDetails = ({ href, header, description, category }: ImageDetailsProp) => (
    <div>
        <section className='flex justify-center items-center gap-10 mx-35 my-35'>
            <ImagePreview href={href} header={header} category={category} />
            <div className="flex flex-col justify-start gap-5">
                <h2 className="text-3xl">{header}</h2>
                <Description text={description} />
                <BlackButton text="Back to Gallery" />
            </div>
        </section>
        <Footer />
    </div>
)

export default ImageDetails
