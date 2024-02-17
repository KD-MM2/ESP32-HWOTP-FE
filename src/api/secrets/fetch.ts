import axios, { AxiosResponse } from "axios";
import { Secret } from "../../components/schemas";

export const FetchAll = async (): Promise<Secret[] | null> => {
    try {
        const response: AxiosResponse<Secret[]> = await axios.get(
            "/api/secrets/fetch"
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
