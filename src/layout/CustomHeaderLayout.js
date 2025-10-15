import {Dropdown, Header, Icon, Logo, TopMenu} from "@ahaui/react";
import logo from '../assets/logo.svg'
import {useLocation, useNavigate} from "react-router-dom";
import {getShouldRender, selectData} from "../redux/reducers/dataSlice";
import {useSelector} from "react-redux";

const PageLayoutHeader = () => {
    const data = useSelector(selectData);
    const {pathname} = useLocation()
    let navigate = useNavigate();
    const shouldRender = useSelector(getShouldRender)
    return <Header fullWidth className='u-fontBold u-borderBottom u-shadowSmall'>
        <Header.Brand>
            <Logo
                src={logo}
                variant="original" height={32}
            />
        </Header.Brand>
        <Header.AbsoluteCenter>
            <TopMenu
                className="u-text200"
                current={pathname.slice(1)} onSelect={(e) => navigate('/' + e, {replace: true})}>
                <TopMenu.Item eventKey="log">Data Onboarding</TopMenu.Item>
                <TopMenu.Item className="neutral80" disabled={!shouldRender || data.typeData === 'article'} eventKey="denoising">Data
                    Denoising</TopMenu.Item>
                <TopMenu.Item className="neutral80" disabled={!shouldRender}
                              eventKey={data.typeData === 'article' ? "explorationFaq" : "exploration"}>Exploration</TopMenu.Item>
                <TopMenu.Item className="neutral80" disabled={!shouldRender || data.typeData === 'article'}
                              eventKey="containment">Containment</TopMenu.Item>
                <TopMenu.Item disabled={true} eventKey="set-up">Set Up</TopMenu.Item>
            </TopMenu>
        </Header.AbsoluteCenter>
        <Header.Right>
            <Dropdown alignRight className="u-marginLeftExtraSmall">
                <Dropdown.Toggle className="u-lineHeightNone">
                    <Icon name="contact" size="medium"/>
                </Dropdown.Toggle>
                <Dropdown.Container className="u-paddingVerticalExtraSmall">
                    <Dropdown.Item>
                        <Icon name="setting" size="small"/>
                        <span className="u-marginLeftExtraSmall">My Profile</span>
                    </Dropdown.Item>
                    <Dropdown.Item>
                        <Icon name="card" size="small"/>
                        <span className="u-marginLeftExtraSmall">Payment</span>
                    </Dropdown.Item>
                    <Dropdown.Item>
                        <Icon name="power" size="small"/>
                        <span className="u-marginLeftExtraSmall">Logout</span>
                    </Dropdown.Item>
                </Dropdown.Container>
            </Dropdown>
        </Header.Right>
    </Header>
};

export default PageLayoutHeader;
