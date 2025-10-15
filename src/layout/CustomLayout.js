import {PageLayout} from '@ahaui/react'
import CustomHeaderLayout from "./CustomHeaderLayout";
import CustomBodyLayout from "./CustomBodyLayout";

function CustomLayout() {
    return <PageLayout>
        <CustomHeaderLayout/>
        <CustomBodyLayout/>
    </PageLayout>;
}

export default CustomLayout;