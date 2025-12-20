import api from "./api";

const locationService = {

    getAllLocations: async (): Promise<any> => {
        const response = await api.get('/location/all');
        return response.data;
    },
    getLocationById: async (id: string): Promise<any> => {
        const response = await api.get(`/location/${id}`);
        return response.data;
    },
    createLocation: async (locationData: any): Promise<any> => {
        const response = await api.post('/location/register', locationData);
        return response.data;
    },
    updateLocation: async (id: string, locationData: any): Promise<any> => {
        const response = await api.put(`/location/update/${id}`, locationData);
        return response.data;
    },
    deleteLocation: async (id: string): Promise<any> => {
        const response = await api.delete(`/location/delete/${id}`);
        return response.data;
    },
   
    getDistrictsByProvince: async (province: string): Promise<any> => {
        const response = await api.get(`/location/districts-by-province?province=${province}`);
        return response.data;
    },
    
    getSectorByDistrict: async (district: string): Promise<any> => {
        const response = await api.get(`/location/sector-by-district?district=${district}`);
        return response.data;
    },
};
export default locationService;