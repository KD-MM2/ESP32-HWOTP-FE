import { ColumnDef } from "@tanstack/react-table";

/////////// TYPES ///////////
export type Secret = {
    id: number;
    issuer: string;
    user: string;
    secret: string;
    interval: number;
    digits: number;
};

export type APIResponseType = {
    status: "info" | "success" | "warning" | "error";
    message: string;
};

export type SettingsObj = {
    ap_ssid: string;
    ap_password: string;
    sta_ssid: string;
    sta_password: string;
    tz: string;
    ntp: string;
    ntp_alt: string;
};

export type Config = {
    key: string;
    value: string;
};

/////////// CONSTANTS ///////////

export const columns: ColumnDef<Secret>[] = [
    {
        header: "Index",
        accessorKey: "id"
    },
    {
        header: "Name",
        accessorKey: "issuer"
    },
    {
        header: "Username",
        accessorKey: "user"
    },
    {
        header: "Seed",
        accessorKey: "secret_sub"
    },
    {
        header: "Interval",
        accessorKey: "interval"
    },
    {
        header: "Digits",
        accessorKey: "digits"
    }
];

export const initialSecret: Secret = {
    id: 0,
    issuer: "",
    user: "",
    secret: "",
    interval: 30,
    digits: 6
};

export const initialAlert: APIResponseType = {
    status: "success",
    message: "Success!"
};

export const initialSettings: SettingsObj = {
    ap_ssid: "",
    ap_password: "",
    sta_ssid: "",
    sta_password: "",
    tz: "",
    ntp: "",
    ntp_alt: ""
};

export const defaultSettings: SettingsObj = {
    ap_ssid: "ESP32-HW-OTP",
    ap_password: "12345678",
    sta_ssid: "SSID",
    sta_password: "PASSWORD",
    tz: "JST-9",
    ntp: "ntp.nict.jp",
    ntp_alt: "ntp.jst.mfeed.ad.jp"
};
