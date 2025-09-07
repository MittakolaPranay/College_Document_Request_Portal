function UserInfo({role,name, email }) {
  return (
<div className="card border-0 shadow-sm" style={{ borderRadius: '15px', maxWidth: '420px' }}>
  <div className="card-body p-4">
    <div className="d-flex align-items-center mb-3">
      <img
        src={"https://ui-avatars.com/api/?name=" + encodeURIComponent(name)}
        alt="Avatar"
        className="rounded-circle me-3"
        style={{ width: "64px", height: "64px", objectFit: "cover" }}
      />
      <div>
        <h5 className="mb-0">{name}</h5>
        <small className="text-muted">{email}</small>
      </div>
      <button
        className="btn btn-outline-success btn-sm ms-auto"
        onClick={() => navigate('/edit-profile')}
      >
        <i className="fas fa-edit me-1"></i>
        Edit Profile
      </button>
    </div>
    <div>
      <span className="badge bg-success">{role || "Student"}</span>
    </div>
  </div>
</div>
  );
}

export default UserInfo;
