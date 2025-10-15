import React from "react";
import {PageLayout} from "@ahaui/react";
import {Navigate, Route, Routes} from 'react-router-dom';
import {useSelector} from "react-redux";
import {getShouldRender} from "../redux/reducers/dataSlice";
import {routes} from "../routes";

const BodyLayout = ({body, footer}) => {
    return <>
        {body && <PageLayout.Body className='u-backgroundNeutral20 u-text300'>
            {body}
        </PageLayout.Body>}
        {footer && footer}
    </>
}

const CustomBodyLayout = () => {
    const shouldRender = useSelector(getShouldRender)
    return (<Routes>
        {routes.map((i, index) => {
            return <Route
                key={index}
                exact
                path={i.path}
                name={i.name}
                element={i.shouldAlwaysRender || shouldRender ?
                    <BodyLayout body={i.element.body} footer={i.element.footer}/> :
                    <Navigate replace to="/log"/>}/>
        })}
        <Route path="*" element={<Navigate replace to="/log"/>}/>
    </Routes>);
};

export default CustomBodyLayout