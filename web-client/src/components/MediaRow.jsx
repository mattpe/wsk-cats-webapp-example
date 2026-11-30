import {Link} from 'react-router';
import {useUserContext} from '../hooks/conxtextHooks';

const MediaRow = ({item}) => {
  const {user} = useUserContext();

  return (
    <tr>
      <td>
        <img
          src={
            import.meta.env.DEV
              ? 'http://localhost:3000' + item.filename
              : item.filename
          }
          alt={item.cat_name}
        />
      </td>
      <td>{item.cat_name}</td>
      <td>{item.weight} kg</td>
      <td>{item.ownername}</td>
      <td>{new Date(item.birthdate).toLocaleDateString('fi-FI')}</td>
      <td>
        {user ? (
          <Link to="/single" state={item}>
            Display
          </Link>
        ) : (
          <p>You must login first.</p>
        )}
      </td>
    </tr>
  );
};

export default MediaRow;
