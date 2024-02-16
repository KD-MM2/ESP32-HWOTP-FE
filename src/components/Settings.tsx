import React from "react";
import { AlertType, Settings, initialAlert, initialSettings } from "./schemas";
import Alert from "./Alert";
import SettingsForm from "./SettingsForm";

export default function Settings() {
    // @ts-ignore
    const [currentSettings, setCurrentSettings] =
        React.useState<Settings>(initialSettings);
    const [alert, setAlert] = React.useState<AlertType>(initialAlert);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function submitUpdate(v: Settings | undefined) {
        return;
    }
    function submitDelete(v: Settings | undefined) {
        return;
    }

    function handleAlert(v: AlertType) {
        setAlert(v);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 10000);
    }

    return (
        <>
            <SettingsForm
                currentSettings={currentSettings}
                submitUpdate={submitUpdate}
                submitDelete={submitDelete}
            />

            <Alert show={showAlert} setShow={setShowAlert} alert={alert} />
        </>
    );
}
