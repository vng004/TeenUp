import axios from 'axios'

export const instance = axios.create({
  baseURL: 'http://localhost:8686/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 5000
})

