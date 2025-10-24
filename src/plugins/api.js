import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNWU1NTY4MmQ0NGNiMTAyNWY3MzFlNmMwZjM2ODJjNCIsIm5iZiI6MTc2MTA1ODQ0NS44MDA5OTk5LCJzdWIiOiI2OGY3OWU4ZDJlODk4YWI1YzVmNWM3NmUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.kgqBMUyJRWNGoAhlotztvw3jpoACP_BLgzuYyTOTE-c`,
  },
});

export default api;