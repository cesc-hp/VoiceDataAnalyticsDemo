import './App.css';
import {Suspense} from "react";
import {createHashHistory} from 'history';
import CustomLayout from "./layout/CustomLayout";
import {HashRouter as Router} from 'react-router-dom';
import {Loader} from "@ahaui/react"

export const history = createHashHistory();

const App = () => {
    return (
        <Router history={history}>
            <Suspense fallback={(<Loader duration={500}/>)}>
                <CustomLayout/>
            </Suspense>
        </Router>
    );
}

export default App;
