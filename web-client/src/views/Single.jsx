import {useLocation, useNavigate} from 'react-router';
import {useUserContext} from '../hooks/conxtextHooks';
import {useCats} from '../hooks/apiHooks';

const Single = () => {
  const location = useLocation();
  const item = location.state;
  //console.log('Location', location);
  //console.log('Location state', location.state);
  const navigate = useNavigate();
  const {user} = useUserContext();
  const {deleteCat} = useCats();

  return (
    <>
      <h2>{item.cat_name}</h2>
      <img
        src={
          import.meta.env.DEV
            ? 'http://localhost:3000' + item.filename
            : item.filename
        }
        alt={item.cat_name}
      />
      <p>Weight: {item.weight}</p>
      <p>Owner: {item.ownername}</p>
      <p>Birthdate: {new Date(item.birthdate).toLocaleDateString('fi-FI')}</p>
      {item.owner_id === user.user_id && (
        <div>
          <p>I'm the owner so I can delete it!</p>
          <button
            onClick={async () => {
              const confirmation = confirm('Are you sure you want to delete this cat?');
              if (!confirmation) {
                return;
              }
              const token = localStorage.getItem('token');
              const result = await deleteCat(item.cat_id, token);
              console.log('deleteCat result', result);
              navigate(-1);
            }}
          >
            Delete
          </button>
        </div>
      )}
      <button onClick={() => navigate(-1)}>Go back</button>
    </>
  );
};

export default Single;
