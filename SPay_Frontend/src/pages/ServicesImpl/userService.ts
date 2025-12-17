import api from "./api";

const userService = {
    getAllUsers: async (): Promise<any> => {
        const response = await api.get('/users/all');
        return response.data;
    },

    getUserById: async (id: string): Promise<any> => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    getUsersByProvince: async (province: string): Promise<any> => {
        const response = await api.get(`/users/province/${province}`);
        return response.data;
    },

    getUsersByDistrict: async (district: string): Promise<any> => {
        const response = await api.get(`/users/district/${district}`);
        return response.data;
    },

    createUser: async (userData: any): Promise<any> => {
        const response = await api.post('/users/register', userData);
        return response.data;
    },

    updateUser: async (id: string, userData: any): Promise<any> => {
        const response = await api.put(`/users/update/${id}`, userData);
        return response.data;
    },

    deleteUser: async (id: string): Promise<any> => {
        const response = await api.delete(`/users/delete/${id}`);
        return response.data;
    },
};

export default userService;