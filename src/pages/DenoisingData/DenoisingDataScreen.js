import Table from "../../components/Table";
import { Card, Icon } from "@ahaui/react"
import { useSelector } from "react-redux";
import { selectData } from "../../redux/reducers/dataSlice";
import { ToggleOption, ToggleOptionItem } from "../../components/toggleOptions/ToggleOption";
import headset from "../../assets/headset.svg"
import user from "../../assets/user.svg"

const TextWidget = ({ title = "", value = " " }) => (<div className="u-paddingExtraSmall b-highlight">
    <Card className='u-roundedLarge u-paddingVerticalMinuscule' body>
        <span className='u-textGray u-text200 u-textNoWrap'>{title}</span><br />
        <span className='u-fontBold u-text400'>{value}</span>
    </Card>
</div>);

const CardLabel = ({ icon, title, label, color }) => (
    <div className="u-paddingHorizontalTiny u-text200">
        <div className={`Grid u-text${color}`}>
            <div className="u-size1of12">
                {typeof icon === "string" ? <Icon name={icon} /> : icon}
            </div>
            <div className="u-size1of12">
                {title}
            </div>
        </div>
        <div className={`Grid u-textWhite u-fontBold`}>
            <div
                className={`u-size10of12 u-offset1of12 u-background${color} u-roundedMedium u-paddingExtraSmall`}>{label}</div>
        </div>
    </div>)

const DenoisingDataScreen = () => {
    const data = useSelector(selectData)
    return (
        <div className='u-minWidthFull text-left u-flex u-flexColumn'>
            <div className="u-flex u-justifyContentCenter b-highlight" style={{ flex: '0 1 auto' }}>
                <TextWidget title="Conversations" value={data["conversation_counts"] ?? 0} />
                <TextWidget title="Number of User Utterances" value={data["number_user_utterances"] ?? 0} />
                <TextWidget title="% Denoised User Utterances"
                    value={`${data["perc_user_utterances_denoised"] ?? 0}%`} />
                <TextWidget title="Number of Agent Responses" value={data["number_agent_utterances"] ?? 0} />
                <TextWidget title="% Denoised of Agent Responses"
                    value={`${data["perc_agent_responses_denoised"] ?? 0}%`} />
            </div>
            <ToggleOption
                current="user"
            >
                <ToggleOptionItem
                    options={{ keepWhiteOnFocusOut: true, borderRadius: 10 }}
                    label={<CardLabel
                        color="Primary"
                        icon={<img src={user} alt=""/>}
                        title="Users"
                        label="Explore User Utterances"
                    />}
                    name="user"
                >
                    <Table type="user" />
                </ToggleOptionItem>
                <ToggleOptionItem
                    options={{ keepWhiteOnFocusOut: true, borderRadius: 10 }}
                    label={<CardLabel
                        color="Purple300"
                        icon={<img src={headset} alt="" />}
                        title="Agents"
                        label="Explore Agent Responses"
                    />}
                    name="agent"
                >
                    <Table type="agent" />
                </ToggleOptionItem>
            </ToggleOption>
        </div>)
}

export default DenoisingDataScreen
