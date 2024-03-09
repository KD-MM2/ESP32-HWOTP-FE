import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";

export const Restore = async (
    formData: FormData
): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType | null> =
            await axios.post("/api/configs/restore", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

        return response.data;
    } catch (error) {
        return null;
    }
};
