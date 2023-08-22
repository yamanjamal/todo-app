import axios from 'axios';

// const { REACT_APP_API_URL } = process.env;

axios.defaults.baseURL = 'http://blink_order_backend.test';

axios.interceptors.request.use(
  async function (request) {
    // Do something before request is sent

    return request;
  },

  function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  function (response) {
    // Do something with response data
    return response;
  },
  function (error) {

    return Promise.reject(error);
  },
);
