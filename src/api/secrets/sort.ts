import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";

export const SortSecrets = async (): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType> = await axios.get(
            "/api/secrets/sort"
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
