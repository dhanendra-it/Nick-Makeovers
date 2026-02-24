import Header from './Header'
import Section2 from './Section2'
import ServicesSection from './Section3'
import PackagesSection from './Section4'
import GallerySection from './Section5'
import ReviewsSection from './Section6'
import Footer from './footer'
import HeroSection from './Hero'


const FullBody = () => {
  return (
    <div>
      {/* section 1  */}
      <Header/>
      {/* hero */}
      <div className='pt-18'>
        <HeroSection/>
      </div>
      {/* Section2 */}
      <Section2/>
      {/* Section 3  */}
      <ServicesSection/>
      {/* section 4 */}
      <PackagesSection/>
      {/* section 5 */}
      <GallerySection/>
      {/* section 6 */}
      <ReviewsSection/>
      {/* section 7 */}
      <Footer/>
      
    </div>
  )
}

export default FullBody
