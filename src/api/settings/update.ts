import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";
import { Config } from "../../components/schemas";

export const Update = async (
    data: Config[]
): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType> = await axios.post(
            "/api/configs/update",
            data
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
