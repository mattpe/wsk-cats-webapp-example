import MediaRow from '../components/MediaRow';
import {useCats} from '../hooks/apiHooks';

const Home = () => {
  const {catsArray} = useCats();

  return (
    <>
      <h2>All cats</h2>
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Weight</th>
            <th>Owner</th>
            <th>Birthdate</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {catsArray.map((item) => (
            <MediaRow
              key={item.cat_id}
              item={item}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};
export default Home;
