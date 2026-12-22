import axios from "axios";

const API = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/',
});

export interface User {
  id: number,
  name: string,
  username: string,
  email: string,
  address: {},
  phone: string,
  website: string,
  company: {}
}

export const fetchUsers = async (): Promise<User[]> => {
  const res = await API.get<User[]>('/users');

  return res.data;
};