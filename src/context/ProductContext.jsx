import { createContext, useEffect, useState } from 'react'
import axios from 'axios'

export const ProductContext = createContext()

export default function ProductContextProvider({ children }) {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])

    const getAllProducts = async () => {
        const res = await axios.get('https://fakestoreapi.com/products')
        setProducts(res.data)
    }

    const getCategories = async () => {
        const res = await axios.get('https://fakestoreapi.com/products/categories')
        setCategories(res.data)
    }

    const getProductsByCategory = async (cat) => {
        const res = await axios.get(`https://fakestoreapi.com/products/category/${cat}`)
        setProducts(res.data)
    }

    useEffect(() => {
        getAllProducts()
        getCategories()
    }, [])

    return (
        <ProductContext.Provider value={{ products, categories, getAllProducts, getProductsByCategory }}>
            {children}
        </ProductContext.Provider>
    )
}