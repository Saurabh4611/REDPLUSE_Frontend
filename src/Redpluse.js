import axios from "axios";

export const signup = (user) => axios.post("http://localhost:8080/Redpluse/users/register", user);

export const getallhelpers = () => axios.get("http://localhost:8080/Redpluse/users/helpers");

export const deletehelper = (id) => axios.delete("http://localhost:8080/Redpluse/users/helpers/" + id);