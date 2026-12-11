import { AppScreenshot } from '@/components/home/app-screenshot'
import { FeatureContent } from '@/components/home/feature-content'
import { FeatureShowcase } from '@/components/home/feature-showcase'
import { m } from '@/paraglide/messages'

export function ImageRecognitionSection() {
  return (
    <FeatureShowcase image='/images/remaku-wallpaper-2.png' reverse>
      <FeatureContent
        cta={m.home_features_imageRecognition_cta()}
        description={m.home_features_imageRecognition_description()}
        href='/docs/image-recognition'
        title={m.home_features_imageRecognition_title()}
      />
      <AppScreenshot scene='image-recognition' />
    </FeatureShowcase>
  )
}
