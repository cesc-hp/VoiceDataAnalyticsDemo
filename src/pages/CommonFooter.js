import {Button, Icon, PageLayout} from "@ahaui/react";
import {useNavigate} from "react-router-dom";
import React from "react";


const CommonFooter = ({text = "Next", to}) => {
    let navigate = useNavigate()
    return <PageLayout.Footer
        className='u-backgroundWhite u-paddingHorizontalMedium u-shadowSmall u-paddingVerticalSmall'>
        <Button className='u-floatRight u-textTransformNone'
                onClick={() => navigate(to)}
        >{text}&nbsp;<Icon name='arrowRoundForward'/>
        </Button>
    </PageLayout.Footer>
}
export default CommonFooter