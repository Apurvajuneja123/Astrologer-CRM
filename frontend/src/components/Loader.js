function Loader({ size = 'medium' }) {
  return (
    <div className={`loader loader--${size}`} role="status" aria-label="Loading">
      <div className="loader__spinner" />
    </div>
  );
}

export default Loader;
