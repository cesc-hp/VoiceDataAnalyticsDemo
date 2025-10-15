import React from "react";
import { Icon } from "@ahaui/react";
import {
  ToggleOption,
  ToggleOptionItem,
} from "../../components/toggleOptions/ToggleOption";
import FormArticlesFaq from "../../components/forms/FormArticlesFaq";
import FormEmailsTickets from "../../components/forms/FormEmailsTickets";
import FormVoiceTranscript from "../../components/forms/FormVoiceTranscript";
import voice from "../../assets/voice.svg";
import chat from "../../assets/chat.svg";
import email from "../../assets/email.svg";
import faq from "../../assets/faq.svg";


const SetupUploadScreen = () => {
  return (
    <div className="Container text-center u-text200">
      <div className="Grid u-justifyContentCenter u-marginVerticalSmall u-text600 u-fontBold u-paddingLarge">
        <div className="u-sizeFill">
          <span>WELCOME TO GOT IT AI&nbsp;Discovery!</span>
        </div>
      </div>
      <ToggleOption current="form_article">
        <ToggleOptionItem
          name="form_article"
          label={<CardLabel
            icon={<img src={faq} alt=""/>}
            title="Articles/FAQs"
        />}
          options={{ customSize: { w: 171, h: 64 } }}
        >
          <FormArticlesFaq type="form_article"/>
        </ToggleOptionItem>
        <ToggleOptionItem
          name="form_emails"
          label={<CardLabel
            icon={<img src={email} alt=""/>}
            title="Emails/Tickets"
        />}
          options={{ customSize: { w: 173, h: 64 } }}
        >
          <FormEmailsTickets type="form_emails"/>
        </ToggleOptionItem>
        <ToggleOptionItem
          name="form_chat"
          label={<CardLabel
            icon={<img src={chat} alt=""/>}
            title="Chat/SMS Logs"
        />}
          options={{ customSize: { w: 173, h: 64 } }}
        >
          <FormVoiceTranscript type="form_chat"/>
        </ToggleOptionItem>
        <ToggleOptionItem
          name="form_voice"
          label={<CardLabel
            icon={<img src={voice} alt=""/>}
            title="Voice Transcripts"
        />}
          options={{ customSize: { w: 173, h: 64 } }}
        >
          <FormVoiceTranscript type="form_voice"/>
        </ToggleOptionItem>
      </ToggleOption>
      
    </div>
  );
};
export default SetupUploadScreen;

const CardLabel = ({icon, title}) => (
  <div className="u-paddingHorizontalTiny u-text200">
      <div className={`Grid`}>
          <div className="u-size1of12">
              {typeof icon === "string" ? <Icon name={icon} /> : icon}
          </div>
          <div className="u-size0of12" style={{display: 'flex',
            'justify-content': 'center',
            'align-items': 'center',}}>
              {title}
          </div>
      </div>
  </div>)
