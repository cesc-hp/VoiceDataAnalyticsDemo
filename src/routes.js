import React from "react";

const SetupUploadScreen = React.lazy(() => import("./pages/SetupUpload/SetupUploadScreen"))
const SetupUploadFooter = React.lazy(() => import("./pages/SetupUpload/SetupUploadFooter"))
const CommonFooter = React.lazy(() => import("./pages/CommonFooter"))
const DenoisingDataScreen = React.lazy(() => import("./pages/DenoisingData/DenoisingDataScreen"))
const ExplorationScreen = React.lazy(() => import("./pages/Exploration/ExplorationScreen"))
const ExplorationForFaq = React.lazy(() => import("./pages/Exploration/ExplorationForFaq"))
const SentimentAnalysis = React.lazy(() => import("./pages/Contaiment/index"))

const routes = [
    {
        name: "Set Up",
        path: "/log",
        element: {body: <SetupUploadScreen/>, footer: <SetupUploadFooter/>},
        shouldAlwaysRender: true
    },
    {
        name: "Data Denoising",
        path: "/denoising",
        element: {
            body: <DenoisingDataScreen/>,
            footer: <CommonFooter to="/exploration"/>
        },
        shouldAlwaysRender: false
    },
    {
        name: "Exploration", path: "/exploration", element: {
            body: <ExplorationScreen/>, footer: <CommonFooter to="/containment"/>
        }, shouldAlwaysRender: false
    }, 
    {
        name: "Exploration", path: "/explorationFaq", element: {
            body: <ExplorationForFaq/>, footer: <CommonFooter to="/log"/>
        }, shouldAlwaysRender: false
    }, 
    {
        name: "Containment",
        path: "/containment",
        element: {body: <SentimentAnalysis/>},
        shouldAlwaysRender: false
    }
]

export {routes}