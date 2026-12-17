import Image from 'next/image'
import { brand } from '@/lib/site'

export function Logo() {
  return (
    <a href="#home" className="flex items-center" aria-label={`${brand.name} home`}>
      <Image
        src="/images/eas-vastu-logo-transparent.png"
        alt="Energy Aacharyaa Shilpa"
        width={300}
        height={190}
        priority
        className="h-auto w-[118px] object-contain sm:w-[138px]"
      />
    </a>
  )
}
