import api from "./api";

const dashboardService = {
    countServices: async (): Promise<any> => {
        const response = await api.get('/dashboard/service');
        return response.data;
    },
    countProducer: async (): Promise<any> => {
        const response = await api.get('/dashboard/producer');
        return response.data;
    },
    countLocation: async (): Promise<any> => {
        const response = await api.get('/dashboard/location');
        return response.data;
    },
    countPayment: async (): Promise<any> => {
        const response = await api.get('/dashboard/payment');
        return response.data;
    },
    sumSalesByWeek: async (): Promise<any> => {
        const response = await api.get('/dashboard/sumSalesByWeek');
        return response.data;
    },
};

export default dashboardService;