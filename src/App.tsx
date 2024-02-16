import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import "./App.css";

import Secrets from "./Secrets";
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
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
}
export default App;
