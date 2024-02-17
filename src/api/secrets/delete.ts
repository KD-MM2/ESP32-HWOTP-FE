import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";

export const DeleteOne = async (
    id: number
): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType> = await axios.post(
            "/api/secrets/delete",
            {
                id
            }
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
