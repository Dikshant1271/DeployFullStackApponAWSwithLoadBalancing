import axios from "axios";

const API_BASE = "http://<AWS-LB-DNS>:5000/api/todos";  // Replace later

export const getTodos = () => axios.get(API_BASE);
export const addTodo = (task) => axios.post(API_BASE, { task });
