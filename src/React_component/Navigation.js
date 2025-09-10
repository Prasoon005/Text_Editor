export default function Navigation({ title="TextUtils", Mode, ToggleMode }) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${Mode} bg-${Mode}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="/">{title}</a>
        {/* ... rest remains the same ... */}
        <div className="form-check form-switch text-light mx-3">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="switchCheckDefault"
            onClick={ToggleMode}
          />
          <label className={`form-check-label text-${Mode === "light" ? "dark" : "light"}`} htmlFor="switchCheckDefault">
            Enable Dark Mode
          </label>
        </div>
      </div>
    </nav>
  );
}
