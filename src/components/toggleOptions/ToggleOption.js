import "./toggle_options.css"
import {useState} from 'react'

const ToggleOptionItem = ({...props}) => {
    const {
        name,
        active,
        onClick,
        label,
        options = {
            keepWhiteOnFocusOut: false,
            borderRadius: 4,
            customSize: {w: undefined, h: undefined},
        }
    } = props

    let style = {borderRadius: `${options.borderRadius}px`}

    if (options.keepWhiteOnFocusOut) {
        style = {
            ...style,
            background: 'white',
        }
    }
    let liStyle;
    if (options.customSize?.w !== undefined && options.customSize?.h !== undefined) {
        liStyle = {
            height: options.customSize.h,
            width: options.customSize.w,
            display: 'flex',
            'justify-content': 'center', 
            'align-items': 'center',
        };
    }

    return (<li className={`${active ? 'active' : ''} u-text200 u-marginHorizontalSmall`} style={{width: 173}}>
        <div className="item-content" style={liStyle}
             onClick={() => onClick(name)}>{label}</div>
        <div className="stick"/>
        <div className="dot">&#10006;</div>
    </li>);
}

const ToggleOption = ({children, current}) => {
    const [active, setActive] = useState(current)

    const getChildren = () => {
        let temp = children.find(i => i.props.name === active).props.children
        return {...temp, props: {...temp.props, current: active}}
    }

    const returnChildren = () => {
        let temp = children.props.children
        return {...temp, props: {...temp.props, current: active}}
    }

    return <div className='u-minHeightFull u-flex u-flexColumn u-flexFill'>
        <ol className="list-toggle-option u-flexGrow0" style={{flex: "0 1 auto"}}>
            { Array.isArray(children) ?
            children.map((i, index) => {
                return {
                    ...i,
                    key: index,
                    props: {...i.props, active: i.props.name === active, onClick: setActive}
                }
            }) : children}
        </ol>
        <div className="content u-backgroundWhite u-paddingSmall u-flexFill">
            <div className="Grid u-paddingVerticalTiny">
                <div className="u-size10of12 u-offset1of12">
                    {Array.isArray(children) ? getChildren() : returnChildren()}
                </div>
            </div>
        </div>
    </div>
}

export {ToggleOption, ToggleOptionItem}