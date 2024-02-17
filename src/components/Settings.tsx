import React from "react";
import {
    AlertType,
    ConfigArrray,
    SettingsObj,
    defaultSettings,
    initialAlert,
    initialSettings
} from "./schemas";
import Alert from "./Alert";
import SettingsForm from "./SettingsForm";
import { Update } from "../api/settings/update";
import { FetchAll } from "../api/settings/fetch";

export default function Settings() {
    const [currentSettings, setCurrentSettings] =
        React.useState<SettingsObj>(initialSettings);
    const [alert, setAlert] = React.useState<AlertType>(initialAlert);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function updateData() {
        FetchAll().then((data) => {
            console.log("Data fetched:", data);
            setCurrentSettings(data);
        });
    }

    React.useEffect(() => {
        updateData();
    }, []);

    const settingsToArray = (settings: SettingsObj): ConfigArrray => {
        const settingsArray = Object.keys(settings).map((key) => ({
            key,
            value: settings[key as keyof SettingsObj]
        }));

        const filteredArray = settingsArray.filter((item) => {
            const originalValue =
                currentSettings[item.key as keyof SettingsObj];
            return item.value !== originalValue;
        });

        return filteredArray;
    };

    function submitUpdate(v: SettingsObj | undefined) {
        if (v === undefined) return;
        console.log("Submitting update:", v, settingsToArray(v));
        Update(settingsToArray(v))
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data updated:", data);
                updateData();
                handleAlert({
                    variant: "success",
                    message: "Data updated successfully!"
                });
            })
            .catch((error) => {
                console.error("Error updating data:", error);
                handleAlert({
                    variant: "error",
                    message: "Error updating data!"
                });
            });
    }
    function submitReset() {
        Update(settingsToArray(defaultSettings))
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data reset:", data);
                updateData();
                handleAlert({
                    variant: "success",
                    message: "Data reset successfully!"
                });
            })
            .catch((error) => {
                console.error("Error reset data:", error);
                handleAlert({
                    variant: "error",
                    message: "Error reset data!"
                });
            });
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
                submitReset={submitReset}
            />

            <Alert show={showAlert} setShow={setShowAlert} alert={alert} />
        </>
    );
}
