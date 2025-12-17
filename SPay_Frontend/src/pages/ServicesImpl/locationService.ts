import api from "./api";

const locationService = {

    getAllLocations: async (): Promise<any> => {
        const response = await api.get('/locations/all');
        return response.data;
    },
    getLocationById: async (id: string): Promise<any> => {
        const response = await api.get(`/locations/${id}`);
        return response.data;
    },
    createLocation: async (locationData: any): Promise<any> => {
        const response = await api.post('/locations/register', locationData);
        return response.data;
    },
    updateLocation: async (id: string, locationData: any): Promise<any> => {
        const response = await api.put(`/locations/update/${id}`, locationData);
        return response.data;
    },
    deleteLocation: async (id: string): Promise<any> => {
        const response = await api.delete(`/locations/delete/${id}`);
        return response.data;
    },
   
    getDistrictsByProvince: async (province: string): Promise<any> => {
        const response = await api.get(`/locations/districts-by-province/${province}`);
        return response.data;
    },
    
    getSectorByDistrict: async (district: string): Promise<any> => {
        const response = await api.get(`/locations/sector-by-district/${district}`);
        return response.data;
    },
};