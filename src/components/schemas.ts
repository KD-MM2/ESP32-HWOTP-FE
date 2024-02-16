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

export type Settings = {
    apSsid: string;
    apPass: string;
    staSsid: string;
    staPass: string;
    tz: string;
    ntp: string;
    ntpAlt: string;
};

export const initialSettings: Settings = {
    apSsid: "",
    apPass: "",
    staSsid: "",
    staPass: "",
    tz: "",
    ntp: "",
    ntpAlt: ""
};
