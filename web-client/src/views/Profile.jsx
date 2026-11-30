import {useUserContext} from '../hooks/conxtextHooks';

const Profile = () => {
  const {user, handleLogout} = useUserContext();

  return (
    <>
      <h2>{user.username}</h2>
      <ul>
        <li>Full name: {user.name}</li>
        <li>Email: {user.email}</li>
        <li>User role: {user.role}</li>
      </ul>
      <button onClick={() => {
        handleLogout();
      }}>Logout</button>
    </>
  );
};

export default Profile;
