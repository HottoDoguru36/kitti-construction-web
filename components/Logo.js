import Image from 'next/image'

// logo.png has a wide empty margin; this frames just the artwork without altering the file.
export default function Logo({ className = '', priority = false }) {
  return (
    <span className={`relative block aspect-[580/350] overflow-hidden ${className}`}>
      <Image
        src="/images/logo.png"
        alt="KTC Kitti Construction"
        width={781}
        height={590}
        sizes="180px"
        priority={priority}
        className="absolute max-w-none"
        style={{ width: '134.66%', height: 'auto', left: '-17.24%', top: '-34.3%' }}
      />
    </span>
  )
}
