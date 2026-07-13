function GateTransition({ covering }) {
  return (
    <div className={`gate-wrapper ${covering ? "gate-covering" : ""}`}>
      <div className="gate-panel gate-left"></div>
      <div className="gate-panel gate-right"></div>
    </div>
  );
}

export default GateTransition;