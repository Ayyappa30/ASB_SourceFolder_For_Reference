//redux
import { createAsyncThunk } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getTVApprovalStatus
export const getTVApprovalStatus: any = createAsyncThunk(
    'getTVApprovalStatus',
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
                `${API_END_POINTS.getTVApprovalStatus}?status=approved&status=rejected&status=pending&order=ASC&page=${data.data.page}${data.data.category ? `&dateCategory=${data.data.category}&startDate=${data.data.startDate}&endDate=${data.data.endDate}&take=10` : ""}`,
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