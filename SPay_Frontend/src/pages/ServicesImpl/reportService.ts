import api from "./api";

const reportService = {
    findServiceReportDate: async (start: Date, end: Date): Promise<any> => {
        const response = await api.get('/report/serviceReportDate', { params: { start, end } });
        return response.data;
    },
    findProducerReportDate: async (start: Date, end: Date): Promise<any> => {
        const response = await api.get('/report/producerReportDate', { params: { start, end } });
        return response.data;
    },
    findPaymentReportDate: async (start: Date, end: Date): Promise<any> => {
        const response = await api.get('/report/paymentReportDate', { params: { start, end } });
        return response.data;
    },
    sumAmountByDateRange: async (start: Date, end: Date): Promise<any> => {
        const response = await api.get('/report/sumAmountByDateRange', { params: { start, end } });
        return response.data;
    },
    sumSalesByDateRange: async (start: Date, end: Date): Promise<any> => {
        const response = await api.get('/report/sumSalesByDateRange', { params: { start, end } });
        return response.data;
    },
};

export default reportService;