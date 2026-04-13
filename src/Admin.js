import { Navigate } from "react-router-dom";
function Admin({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <div style={{ padding: 20 }}>
      <h3>Welcome to my SPA route protected</h3>
    </div>
  );
}
export default Admin;
