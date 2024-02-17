import axios, { AxiosResponse } from "axios";
import { APIResponseType } from "../../components/schemas";

export const UpdateOne = async (
    id: number,
    issuer: string,
    user: string,
    secret: string,
    interval: number,
    digits: number
): Promise<APIResponseType | null> => {
    try {
        const response: AxiosResponse<APIResponseType> = await axios.post(
            "/api/secrets/update",
            {
                id,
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
