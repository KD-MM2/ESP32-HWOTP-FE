import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import "./App.css";

import Secrets from "./components/Secrets";
import Settings from "./components/Settings";

function App() {
    return (
        <div className="App">
            <h1>ESP32 Hardware OTP</h1>
            <Tabs>
                <TabList>
                    <Tab>SECRETS</Tab>
                    <Tab>SETTINGS</Tab>
                </TabList>

                <TabPanel>
                    <Secrets />
                </TabPanel>
                <TabPanel>
                    <Settings />
                </TabPanel>
            </Tabs>
        </div>
    );
}
export default App;
