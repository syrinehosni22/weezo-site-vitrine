export default function Phone({ src, alt, scanning = false, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__island" />
      <div className="phone__screen">
        <img src={src} alt={alt} />
        {scanning && (
          <div className="phone__scan" aria-hidden="true">
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <span className="scanline" />
          </div>
        )}
      </div>
    </div>
  );
}
