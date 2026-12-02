import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/conxtextHooks';
import {useEffect} from 'react';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <>
      <header>
        <h1>Cats web app (React)</h1>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link to="/profile">Profile</Link>
                </li>
                <li>
                  <Link to="/upload">Upload</Link>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login">Login</Link>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main>
        <p>Hi {user?.username ?? 'visitor'}!</p>
        <Outlet />
      </main>
      <footer>
        <p>&copy; Teachers 2026</p>
      </footer>
    </>
  );
};

export default Layout;
