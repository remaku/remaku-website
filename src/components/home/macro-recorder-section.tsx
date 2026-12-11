import { AppScreenshot } from '@/components/home/app-screenshot'
import { FeatureContent } from '@/components/home/feature-content'
import { FeatureShowcase } from '@/components/home/feature-showcase'
import { m } from '@/paraglide/messages'

export function MacroRecorderSection() {
  return (
    <FeatureShowcase image='/images/remaku-wallpaper-3.png'>
      <FeatureContent
        cta={m.home_features_macroRecorder_cta()}
        description={m.home_features_macroRecorder_description()}
        href='/docs/step-editing'
        title={m.home_features_macroRecorder_title()}
      />
      <AppScreenshot scene='recording-setup' />
    </FeatureShowcase>
  )
}
