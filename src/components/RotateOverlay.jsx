function RotateOverlay() {
  return (
    <div className="rotate-overlay">
      <div className="rotate-icon">
        <svg viewBox="0 0 100 100" width="72" height="72">
          <rect x="30" y="15" width="40" height="70" rx="6" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="50" cy="78" r="2.5" fill="currentColor" />
        </svg>
      </div>
      <div className="rotate-title">ROTATE YOUR DEVICE</div>
      <div className="rotate-sub">NK-OS is optimized for landscape mode</div>
    </div>
  );
}

export default RotateOverlay;