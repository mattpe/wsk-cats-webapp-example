import {useLocation, useNavigate} from 'react-router';

const Single = () => {
  const location = useLocation();
  const item = location.state;
  //console.log('Location', location);
  //console.log('Location state', location.state);
  const navigate = useNavigate();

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
      <h4>Owner: {item.ownername}</h4>
      <button onClick={() => navigate(-1)}>Go back</button>
    </>
  );
};

export default Single;
