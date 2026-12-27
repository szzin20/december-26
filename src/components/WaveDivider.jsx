export default function WaveDivider() {
  return (
    <div className="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
        <path
          className="wave-divider__back"
          d="M0 20C170 54 270 4 460 20s260 43 440 20 330-43 540-15v39H0Z"
        />
        <path
          className="wave-divider__front"
          d="M0 34c200-27 300 18 500 8s330-32 520-10 270 29 420 9v23H0Z"
        />
      </svg>
    </div>
  )
}
