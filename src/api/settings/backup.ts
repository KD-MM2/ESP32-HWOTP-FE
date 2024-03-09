import axios, { AxiosResponse } from "axios";

export const Backup = async (): Promise<Blob | null> => {
    try {
        const response: AxiosResponse<Blob> = await axios.get(
            "/api/configs/backup",
            {
                responseType: "blob"
            }
        );

        return response.data;
    } catch (error) {
        return null;
    }
};
