import { AppScreenshot } from '@/components/home/app-screenshot'
import { FeatureContent } from '@/components/home/feature-content'
import { FeatureShowcase } from '@/components/home/feature-showcase'
import { m } from '@/paraglide/messages'

export function VisualEditorSection() {
  return (
    <FeatureShowcase image='/images/remaku-wallpaper-1.png'>
      <FeatureContent
        cta={m.home_features_visualEditor_cta()}
        description={m.home_features_visualEditor_description()}
        href='/docs/step-editing'
        title={m.home_features_visualEditor_title()}
      />
      <AppScreenshot scene='add-step' className='mx-auto max-w-md' />
    </FeatureShowcase>
  )
}
