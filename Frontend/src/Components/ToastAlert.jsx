import { Toast, ToastContainer } from 'react-bootstrap';

function ToastAlert({ show, onClose, message, bg = "success" }) {
  return (
    <ToastContainer position="top-center" className="p-3" style={{ zIndex: 9999 }}>
      <Toast onClose={onClose} show={show} delay={3000} autohide bg={bg}>
        <Toast.Body className="text-white">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default ToastAlert;