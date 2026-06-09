export default function Toast({ toast }) {
    return (
        <div className={`toast ${toast.visible ? 'show' : ''}`}>
            <i className="ri-check-line toast__icon"></i>
            <span className="toast__message">{toast.message}</span>
        </div>
    );
}