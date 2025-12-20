import api from "./api";

const producerService = {
    getAllProducer : async (): Promise<any> => {
        const response = await api.get('/producer/all');
        return response.data;
    },
    getProducerById : async (id: string): Promise<any> => {
        const response = await api.get(`/producer/${id}`);
        return response.data;
    },
    createProducer : async (producerData: any): Promise<any> => {
        const response = await api.post('/producer/register', producerData);
        return response.data;
    },
    updateProducer : async (id: string, producerData: any): Promise<any> => {
        const response = await api.put(`/producer/update/${id}`, producerData);
        return response.data;
    },
    deleteProducer : async (id: string): Promise<any> => {
        const response = await api.delete(`/producer/delete/${id}`);
        return response.data;
    },
    getServicesByProducerId : async (producerId: string): Promise<any> => {
        const response = await api.get(`/producer/service/${producerId}`);
        return response.data;
    },
};
export default producerService;