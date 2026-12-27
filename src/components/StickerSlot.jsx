import { useState } from 'react'

export default function StickerSlot({ fileName, alt, className = '' }) {
  const [imageUnavailable, setImageUnavailable] = useState(false)
  const imageUrl = `${import.meta.env.BASE_URL}images/${fileName}`

  return (
    <span className={`sticker-slot ${className}`}>
      {imageUnavailable ? (
        <span
          className="sticker-slot__placeholder"
          role="img"
          aria-label={`Add ${fileName} to public/images to show ${alt}`}
        >
          <span aria-hidden="true">✿</span>
          <small>{fileName}</small>
        </span>
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          onError={() => setImageUnavailable(true)}
        />
      )}
    </span>
  )
}
