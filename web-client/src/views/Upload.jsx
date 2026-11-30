import {useState} from 'react';
import useForm from '../hooks/formHooks';
import {useCats} from '../hooks/apiHooks';
import {useNavigate} from 'react-router';

const Upload = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const initValues = {
    cat_name: '',
    weight: 0,
    birthdate: new Date(),
  };

  const {postCat} = useCats();

  const doUpload = async (data) => {
    const token = localStorage.getItem('token');
    try {
      console.log('upload file & data', file, data);
      const result = await postCat(file, data, token);
      console.log('doUpload result', result);
      alert('Upload OK');
      navigate('/');
    } catch (error) {
      alert('Upload failed: ' + error.message);
      console.error(error.message);
    }
  };

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      // TODO: set the file to state
      setFile(evt.target.files[0]);
    }
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doUpload,
    initValues,
  );

  return (
    <>
      <h2>Upload</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="cat_name">Cat name</label>
          <input
            name="cat_name"
            type="text"
            id="cat_name"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="weight">Weight (kg)</label>
          <input
            name="weight"
            type="number"
            id="weight"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="birthdate">Birthdate</label>
          <input
            name="birthdate"
            type="date"
            id="birthdate"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          disabled={file && inputs.cat_name.length > 3 ? false : true}
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
