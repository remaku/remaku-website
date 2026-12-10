type TemplatePreviewProps = {
  alt: string
  src: string
}

export function TemplatePreview(props: TemplatePreviewProps) {
  const { alt, src } = props

  return (
    <div className='relative aspect-video overflow-hidden rounded-md bg-app-preview-control'>
      <img src={src} alt={alt} className='size-full object-cover' />
    </div>
  )
}
