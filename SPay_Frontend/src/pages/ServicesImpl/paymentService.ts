
import api from "./api";

const paymentService = {

    getAllPayments: async (): Promise<any> => {
        const response = await api.get('/payment/all');
        return response.data;
    },
    getPaymentById: async (id: string): Promise<any> => {
        const response = await api.get(`/payment/${id}`);
        return response.data;
    },
    createPayment: async (paymentData: any): Promise<any> => {
        const response = await api.post('/payment/register', paymentData);
        return response.data;
    },
    updatePayment: async (id: string, paymentData: any): Promise<any> => {
        const response = await api.put(`/payment/update/${id}`, paymentData);
        return response.data;
    },
    deletePayment: async (id: string): Promise<any> => {
        const response = await api.delete(`/payment/delete/${id}`);
        return response.data;
    },  
    getServicesByProducerId : async (producerId: string): Promise<any> => {
        const response = await api.get(`/producer/service/${producerId}`);
        return response.data;
    },
    
};  
export default paymentService;