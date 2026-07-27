import fetchData from "../lib/fetchData";
import {CertificateRequest,CertificateResponse} from "../type/certificate";

const certificateService = {
    getAll: (): Promise<CertificateResponse[]> => {
        return fetchData.get('/certificates');
    },
    create: (data: CertificateRequest): Promise<CertificateResponse> => {
        return fetchData.post('/certificates', data);
    }
};

export default certificateService;
