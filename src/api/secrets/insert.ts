import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";

export const InsertNew = async (
    issuer: string,
    user: string,
    secret: string,
    interval: number,
    digits: number
): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType> = await axios.post(
            "/api/secrets/insert",
            {
                issuer,
                user,
                secret,
                interval,
                digits
            }
        );
        return response.data;
    } catch (error) {
        return null;
    }
};
