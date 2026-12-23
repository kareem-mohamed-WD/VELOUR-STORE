function Notification({ message, type, onClose }) {
  return (
    <>
      <div className={`toast toast-${type}`}>
        <div className="toast-icon">
          {type === "success" && <i className="fa-solid fa-circle-check"></i>}

          {type === "error" && <i className="fa-solid fa-circle-xmark"></i>}

          {type === "warning" && (
            <i className="fa-solid fa-triangle-exclamation"></i>
          )}
        </div>

        <p>{message}</p>

        <button type="button" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
    </>
  );
}

export default Notification;
