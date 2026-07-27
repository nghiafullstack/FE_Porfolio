import fetchData from "../lib/fetchData"
import {DashboardSummaryResponse} from "../type/dashboard"

const dashboardService = {
    getAll: (): Promise<DashboardSummaryResponse> => {
        return fetchData.get('/dashboard/summary')
    }
};

export default dashboardService;
