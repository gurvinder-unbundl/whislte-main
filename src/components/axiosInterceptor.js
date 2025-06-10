import axios from 'axios';

const setAuthorizationHeader = (apiKey) => {
  axios.defaults.headers.common['Authorization'] = `Bearer ${apiKey}`;
};

// Add a request interceptor
axios.interceptors.request.use(function (config) {
  // Do something before request is sent
  setAuthorizationHeader(123);
  return config;
}, function (error) {
  // Do something with request error
  return Promise.reject(error);
});

export default axios;
