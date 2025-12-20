import api from './api';

export interface Service {
    id: string;
    names: string;
    price: number;
    serviceStatus: boolean;
}

const servicesService = {
    getAllServices: async (): Promise<any> => {
        const response = await api.get('/services/all');
        return response.data;
    },

    getServiceById: async (id: string): Promise<Service> => {
        const response = await api.get<Service>(`/services/${id}`);
        return response.data;
    },

    createService: async (serviceData: Omit<Service, 'id'>): Promise<Service> => {
        const response = await api.post<Service>('/services/register', serviceData);
        return response.data;
    },

    updateService: async (id: string, serviceData: Partial<Service>): Promise<Service> => {
        const response = await api.put<Service>(`/services/update/${id}`, serviceData);
        return response.data;
    },

    deleteService: async (id: string): Promise<void> => {
        await api.delete(`/services/delete/${id}`);
    }
};

export default servicesService;