import Nav from '@/src/components/Nav'
import Image from 'next/image'
import * as motion from "motion/react-client"
import Footer from '@/src/components/Footer'

export default function page() {
  return (
    <main className="relative mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 sm:py-14 lg:px-16 xl:px-24 2xl:px-32 z-10">
      <Nav />

      <motion.section className='columns-1 gap-5 sm:columns-2 xl:columns-3'
        initial={{ filter: "blur(10px)", opacity: 0, y: -2 }}
        animate={{ filter: "none", opacity: 1, y: 0 }}
      >
        <Image className="w-full mb-5" src={"/image.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image2.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image3.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image4.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image5.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image6.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image6.jpg"} width={320} height={340} alt='random' />
        <Image className="w-full mb-5" src={"/image6.jpg"} width={320} height={340} alt='random' />
      </motion.section>

      <Footer />
    </main>
  )
}
