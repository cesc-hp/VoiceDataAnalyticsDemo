import {Form} from "@ahaui/react";

const FileLoader = ({children, value, onChange, disabled = false, accept = '*'}) => {
    return (
        <Form.Group>
            <div className='u-hidden text-center'/>
            <Form.Label className='u-minWidthFull u-border u-paddingExtraSmall u-textCenter u-text300 u-fontMedium'>
                <input
                    value={value}
                    accept={accept}
                    disabled={disabled}
                    style={{display: 'none'}}
                    multiple
                    type="file"
                    onChange={onChange}
                />
                {children}
            </Form.Label>
        </Form.Group>
    );
};

export default FileLoader