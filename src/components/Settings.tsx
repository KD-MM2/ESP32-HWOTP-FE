import React from "react";
import { Secret, initialSecret } from "./schemas";
import Alert from "./Alert";
import SettingsForm from "./SettingsForm";

export default function Settings() {
    const [selectedSecret, setSelectedSecret] =
        React.useState<Secret>(initialSecret);

    return (
        <>
            <SettingsForm />

            <Alert
                show={false}
                setShow={() => {}}
                alert={{ variant: "info", message: "" }}
            />
        </>
    );
}
