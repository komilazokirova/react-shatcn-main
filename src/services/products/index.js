import axios from "axios"

const baseURL = "https://api.escuelajs.co/api/v1"

export const createProduct = async (data) => {
  const res = await axios.post(`${baseURL}/products`, data)
  return res.data
}

export const getCategories = async () => {
  const res = await axios.get(`${baseURL}/categories`)
  return res.data
}