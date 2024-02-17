import { ColumnDef } from "@tanstack/react-table";

export type Secret = {
    id: number;
    issuer: string;
    user: string;
    secret: string;
    interval: number;
    digits: number;
};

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

export type AlertType = {
    variant: "info" | "success" | "warning" | "error";
    message: string;
};

export const initialAlert: AlertType = {
    variant: "success",
    message: "Success!"
};

export type SettingsObj = {
    ap_ssid: string;
    ap_password: string;
    sta_ssid: string;
    sta_password: string;
    tz: string;
    ntp: string;
    alt_ntp: string;
};

export type Config = {
    key: string;
    value: string;
};

export type ConfigArrray = Config[];

export const initialSettings: SettingsObj = {
    ap_ssid: "",
    ap_password: "",
    sta_ssid: "",
    sta_password: "",
    tz: "",
    ntp: "",
    alt_ntp: ""
};

export const defaultSettings: SettingsObj = {
    ap_ssid: "ESP32-HW-OTP",
    ap_password: "12345678",
    sta_ssid: "SSID",
    sta_password: "PASSWORD",
    tz: "JST-9",
    ntp: "ntp.nict.jp",
    alt_ntp: "ntp.jst.mfeed.ad.jp"
};
