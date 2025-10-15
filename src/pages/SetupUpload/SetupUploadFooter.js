import {Button, Icon, PageLayout} from "@ahaui/react";
import {useNavigate} from "react-router-dom";
import {selectData} from "../../redux/reducers/dataSlice";
import {useSelector} from "react-redux";
import React from "react";

const SetupUploadFooter = () => {
    const data = useSelector(selectData);
    let navigate = useNavigate()
    return <PageLayout.Footer
        className='u-backgroundWhite u-paddingHorizontalMedium u-borderTop u-shadowSmall u-paddingVerticalSmall'>
        <Button variant='secondary' className='u-textTransformNone u-fontBold'>* Click here for data format</Button>
        <Button className='u-floatRight u-textTransformNone'
                onClick={() => navigate(data.typeData === 'article' ? "/explorationFaq" : "/denoising")}
        >Let's get started&nbsp;<Icon name='arrowRoundForward'/>
        </Button>
    </PageLayout.Footer>
}
export default SetupUploadFooter