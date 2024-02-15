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
