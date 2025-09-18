//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../../apiServices';
import { API_END_POINTS } from '../../../../../../apiServices/apiEndpoint';



// getDashboardData
export const getDashboardData: any = createAsyncThunk(
    'getDashboardData',
    async (
        data: {
            data: any;
            callBack: (response: any) => void;
            errCallBack: (response: any) => void;
        },
        thunkAPI,
    ) => {
        try {
            const response: any = await APIKit().get(
                `${API_END_POINTS.getDashboardData}?dashboardReportType=analytics&dashboardAnalyticsFilter=${data?.data.filter}&customStartDate=${data?.data?.customStartDate ??""}&customEndDate=${data?.data?.customEndDate ?? ""}`
            );
            if (response?.status === 200 || response?.status === 201) {
                data.callBack(response.data);
                return response.data;
            }
        } catch (error: any) {
            data.errCallBack(error?.message);
            return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
        }
    },
);



// Define the initial state
interface DiffusionApprovalsModuleState {
    isLoading: boolean;
}

const initialState: DiffusionApprovalsModuleState = {
    isLoading: false,
};

// Slice
const diffusionApprovalsModuleSlice = createSlice({
    name: 'diffusionApprovalsModuleSlice',
    initialState,
    reducers: {},
    extraReducers: builder => {
        // getApprovalListRequest
        builder.addCase(getDashboardData.pending, state => {
            state.isLoading = false;
        });
        builder.addCase(getDashboardData.fulfilled, state => {
            state.isLoading = false;
        });
        builder.addCase(getDashboardData.rejected, state => {
            state.isLoading = false;
        });

    },
});

// Export actions and reducer

export default diffusionApprovalsModuleSlice.reducer;