import { useState } from "react";
function Authenticator({ children }) {
  const [user, setUser] = useState(null);

  const login = (username) => setUser({ name: username });

  return children({ user, login });
}

export default Authenticator;
