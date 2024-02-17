import axios, { AxiosResponse } from "axios";
import { Config } from "../../components/schemas";

export const FetchAll = async (): Promise<Config[] | null> => {
    try {
        const response: AxiosResponse<Config[]> = await axios.get(
            "/api/configs/fetch"
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
