import axios, { AxiosInstance } from 'axios';
import { BaseURI } from 'config';
import { logout } from 'lib/redux/reducers/authReducer';
import { dispatch, store } from 'lib/redux/store';

const Axios: AxiosInstance = axios.create();

export const setAxiosToken = () => {
  Axios.interceptors.request.use(
    (config: any) => {
      config.baseURL = BaseURI;
      const accessToken = store.getState().auth.token?.accessToken;
      if (accessToken) {
        config.headers.authorization = `Bearer ${accessToken}`;
      }
      if (
        config.url === 'playerkyc/ocr' ||
        config.url === 'playerkyc/verifyFaceMatch' ||
        config.url === 'playerauth/profile'
      ) {
        config.headers['Content-Type'] = 'multipart/form-data';
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
};

Axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    if (response && [400, 500, 422, 413, 429].includes(response.status)) {
      alert(response.data.message || 'Internal Server Error');
    } else if (response && response.status === 401) {
      alert(response.data.message || 'Internal Server Error');
      dispatch(logout());
    } else {
      console.log(response.data);
    }
    return Promise.reject(error);
  }
);

setAxiosToken();

export default Axios;
