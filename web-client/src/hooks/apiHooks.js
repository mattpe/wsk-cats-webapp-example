import {useState, useEffect} from 'react';
import {fetchData} from '../utils/fetchData';

const CATS_API = import.meta.env.VITE_CATS_API;

/**
 * Custom hook for all cats endpoints
 *
 */
const useCats = () => {
  const [catsArray, setCatsArray] = useState([]);

  useEffect(() => {
    const getCats = async () => {
      const cats = await fetchData(CATS_API + '/cats');
      setCatsArray(cats);
    };
    getCats();
  }, []);

  const postCat = async (file, data, token) => {
    //console.log('postCat', file, data, token);
    const formData = new FormData();
    formData.append('image', file);
    formData.append('cat_name', data.cat_name);
    formData.append('weight', data.weight);
    formData.append('birthdate', data.birthdate);
    console.log('postCat formData', formData);
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const result = await fetchData(CATS_API + '/cats', fetchOptions);
    return result;
  };

  const deleteCat = async (catId, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    return await fetchData(CATS_API + '/cats/' + catId, fetchOptions);
  };

  return {catsArray, postCat, deleteCat};
};

/**
 * /user resource endpoints
 */
const useUser = () => {
  const getUserInformation = async (userId) => {
    const user = await fetchData(`${CATS_API}/users/${userId}`);
    return user;
  };

  const getUserByToken = async (token) => {
    const result = await fetchData(`${CATS_API}/auth/me`, {
      headers: {Authorization: 'Bearer ' + token},
    });
    return result.user;
  };

  const postRegistration = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const registrationResult = await fetchData(
      `${CATS_API}/users`,
      fetchOptions,
    );
    return registrationResult;
  };

  return {getUserInformation, getUserByToken, postRegistration};
};

/**
 * Auth api /auth resource
 */
const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(CATS_API + '/auth/login', fetchOptions);
    return loginResult;
  };

  return postLogin;
};

export {useCats, useUser, useAuthentication};
