import axios from "axios";

export const api = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
  headers: {
    "Accept": "application/json",
    "Content-Type": "application/json"
  },
})
