import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const normaliseProduct = (product) => {
    if (!product || typeof product !== 'object') return product;

    return {
        ...product,
        _id: product._id ?? product.id,
        countInStock: product.countInStock ?? product.count_in_stock ?? 0,
        category: product.category_name ?? product.category?.name ?? product.category ?? 'Collection',
        image: product.image || '/hero-model.jpg',
    };
};

api.interceptors.response.use((response) => {
    if (Array.isArray(response.data)) {
        response.data = response.data.map(normaliseProduct);
    } else if (response.config.url?.startsWith('/products/')) {
        response.data = normaliseProduct(response.data);
    }

    return response;
});

// Add a request interceptor to add the token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
