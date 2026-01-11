import axios from "axios";

export const signup = (user) => axios.post("http://localhost:8080/Redpluse/users/register", user);