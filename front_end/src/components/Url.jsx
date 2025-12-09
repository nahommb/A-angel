import axios from "axios";
const basepath=axios.create({
    baseURL: "https://a-plus-angel.onrender.com/api",
})
export default basepath;
