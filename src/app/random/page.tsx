import Nav from '@/src/components/Nav'
import Image from 'next/image'
import * as motion from "motion/react-client"
import Footer from '@/src/components/Footer'

export default function page() {
  return (
    <main className="relative px-50 py-14 z-10">
      <Nav />

      <motion.section className='columns-3 gap-5'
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
