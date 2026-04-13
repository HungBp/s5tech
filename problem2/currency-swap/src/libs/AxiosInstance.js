import axios from "axios";

export default axios.create({
    baseURL: 'https://interview.switcheo.com/',
    timeout: 1000,
});