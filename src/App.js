import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import About from "./About";
import Home from "./Home";
import NotFound from "./NotFound";
import Posts from "./Posts";
import PostList from "./PostList";
import Post from "./Post";
import LogIn from "./Login";
import Admin from "./Admin";
import Authenticator from "./Authenticator";

function App() {
  return (
    <Router>
      <nav style={{ margin: 10 }}>
        <Link to="/" style={{ padding: 5 }}>
          Home
        </Link>
        <Link to="/about" style={{ padding: 5 }}>
          About
        </Link>
        <Link to="/posts" style={{ padding: 5 }}>
          Posts
        </Link>
        <Link to="/admin" style={{ padding: 5 }}>
          Admin
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostList />} />
          <Route path=":slug" element={<Post />} />
        </Route>
      </Routes>
      <Authenticator>
        {({ user, login }) => (
          <Routes>
            <Route path="/login" element={<LogIn login={login} />} />
            <Route path="/admin" element={<Admin user={user} />} />
          </Routes>
        )}
      </Authenticator>
    </Router>
    //em bị thiếu page 404 do chưa biết đặt ở đâu sau khi thêm Authenticator ạ
  );
}

export default App;
