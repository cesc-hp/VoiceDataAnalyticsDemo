import {useEffect, useState} from "react";
import {shuffle} from "../utils/functions";
import {Badge} from "@ahaui/react"
import DiffText from "./DiffText";
import {useSelector} from "react-redux";
import {selectData} from "../redux/reducers/dataSlice";
import ReactDiffViewer from "react-diff-viewer";


const Table = ({type}) => {
    const {conversations} = useSelector(selectData)
    const [items, setItems] = useState([])
    const [end, setEnd] = useState(10)
    useEffect(() => {
        processDataTable(true)
    }, [type])

    const processDataTable = (randomize = false) => {
        let temp = []
        conversations.map((i) => {
            let ut = i["utterances"]
            if (type) {
                ut = ut.filter(x => {
                    return x["actor"] === type;
                })
            }
            temp.push(...ut)
        }, [])
        //randomize items before adding it to the state
        setItems(randomize ? shuffle(temp) : temp)
    }

    return <>
        <div className="Grid u-justifyContentCenter u-marginVerticalSmall">
            <div className="u-sizeFill u-textCenter">
                <span className="u-text200 u-textNeutral800">Denoised Paraphrases</span>
            </div>
        </div>
        <div className="u-widthFull u-block u-overflowHorizontalAuto u-border sb"
             style={{
                 maxHeight: 350
             }}>
            <table className="Table Table--stickyHeader u-backgroundWhite u-textDark u-text200 noBorder">
                <thead>
                <tr>
                    <th colSpan={2} scope="col" width="20%">Utterance Id</th>
                    <th colSpan={10} scope="col">
                        <div className="Grid Grid--withoutGutter">
                                <div className="u-size6of12">Original Text</div>
                                <div className="u-size6of12">Denoised Text</div>
                        </div>
                    </th>
                </tr>
                </thead>
                <tbody>
                {items.slice(0, end).map((utterance, index) => {
                    let style = {padding: '0 2px !important'};
                    return (
                        <tr key={index}>
                            <td colSpan={1} style={style}>{utterance["utterance_id"]}</td>
                            <td colSpan={10} style={style}>
                                <DiffText
                                    original={utterance["text"]}
                                    denoised={utterance["clean_text"]}
                                    splitView={true}
                                    hideLineNumbers
                                /></td>
                        </tr>)
                })}
                </tbody>
            </table>
        </div>
        <div className="u-sizeFill grid u-marginVerticalSmall u-paddingVerticalTiny">
            <div className="u-sizeFill">
                <span className="u-floatRight">
                    <Badge className="u-cursorPointer" variant="primary_subtle"
                           onClick={() => setEnd(end + 5)}>Load more</Badge>
            </span>
            </div>
        </div>
    </>
}


export default Table