import api from "./api";

const producerService = {
    getAllProducer : async (): Promise<any> => {
        const response = await api.get('/producers/all');
        return response.data;
    },
    getProducerById : async (id: string): Promise<any> => {
        const response = await api.get(`/producers/${id}`);
        return response.data;
    },
    createProducer : async (producerData: any): Promise<any> => {
        const response = await api.post('/producers/register', producerData);
        return response.data;
    },
    updateProducer : async (id: string, producerData: any): Promise<any> => {
        const response = await api.put(`/producers/update/${id}`, producerData);
        return response.data;
    },
    deleteProducer : async (id: string): Promise<any> => {
        const response = await api.delete(`/producers/delete/${id}`);
        return response.data;
    },
    getServicesByProducerId : async (producerId: string): Promise<any> => {
        const response = await api.get(`/producers/service/${producerId}`);
        return response.data;
    },
}