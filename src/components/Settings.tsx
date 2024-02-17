import React from "react";
import {
    APIResponseType,
    Config,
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
    const [alert, setAlert] = React.useState<APIResponseType>(initialAlert);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function updateData() {
        FetchAll().then((data) => {
            if (data === null) return;
            console.log("Data fetched:", data);
            setCurrentSettings(configArrayToSettingsObj(data));
        });
    }

    React.useEffect(() => {
        updateData();
    }, []);

    const configArrayToSettingsObj = (configArray: Config[]): SettingsObj => {
        return configArray.reduce((settingsObj, config) => {
            const key = config.key as keyof SettingsObj;
            const value = config.value;
            settingsObj[key] = value;
            return settingsObj;
        }, {} as SettingsObj);
    };

    const settingsObjToArray = (settings: SettingsObj): Config[] => {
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
        console.log("Submitting update:", settingsObjToArray(v));
        Update(settingsObjToArray(v))
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data updated:", data);
                updateData();
                handleAlert({
                    status: data.status,
                    message: "Data updated successfully!"
                });
            })
            .catch((error) => {
                console.error("Error updating data:", error);
                handleAlert({
                    status: "error",
                    message: "Error updating data!"
                });
            });
    }
    function submitReset() {
        Update(settingsObjToArray(defaultSettings))
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                console.log("Data reset:", data);
                updateData();
                handleAlert({
                    status: data.status,
                    message: "Data reset successfully!"
                });
            })
            .catch((error) => {
                console.error("Error reset data:", error);
                handleAlert({
                    status: "error",
                    message: "Error reset data!"
                });
            });
    }

    function handleAlert(v: APIResponseType) {
        setAlert(v);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 6000);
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
