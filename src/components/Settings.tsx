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
import { Backup } from "../api/settings/backup";
import { Restore } from "../api/settings/restore";
import { SortSecrets } from "../api/secrets/sort";

export default function Settings() {
    const [currentSettings, setCurrentSettings] =
        React.useState<SettingsObj>(initialSettings);
    const [alert, setAlert] = React.useState<APIResponseType>(initialAlert);
    const [showAlert, setShowAlert] = React.useState<boolean>(false);

    function updateData() {
        FetchAll().then((data) => {
            if (data === null) return;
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
        Update(settingsObjToArray(v))
            .then((data) => {
                if (data === null || data.status === "error") throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
                updateData();
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error updating data!"
                });
            });
    }

    function submitReset() {
        Update(settingsObjToArray(defaultSettings))
            .then((data) => {
                if (data === null) throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
                updateData();
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error reset data!"
                });
            });
    }

    function submitBackup() {
        Backup()
            .then((backupFile) => {
                if (backupFile) {
                    const downloadLink = document.createElement("a");
                    downloadLink.href = URL.createObjectURL(backupFile);
                    downloadLink.download = "hwotp.db";
                    downloadLink.click();
                    URL.revokeObjectURL(downloadLink.href);
                    handleAlert({
                        status: "success",
                        message: "File download started!"
                    });
                } else {
                    handleAlert({
                        status: "error",
                        message: "Backup file not available!"
                    });
                }
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error backing up file!"
                });
            });
    }

    function submitRestore(v: FormData | undefined) {
        if (v === undefined) return;
        Restore(v)
            .then((data) => {
                if (data === null) throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
                updateData();
            })
            .catch((error) => {
                console.error(error);
                handleAlert({
                    status: "error",
                    message: "Error restore data!"
                });
            });
    }

    function submitSortSecrets() {
        SortSecrets()
            .then((data) => {
                if (data === null) throw new Error();
                handleAlert({
                    status: data.status,
                    message: data.message
                });
                updateData();
            })
            .catch(() => {
                handleAlert({
                    status: "error",
                    message: "Error sorting secrets!"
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
                submitBackup={submitBackup}
                submitRestore={submitRestore}
                submitSortSecrets={submitSortSecrets}
            />

            <Alert show={showAlert} setShow={setShowAlert} alert={alert} />
        </>
    );
}
