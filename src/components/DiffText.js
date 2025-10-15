import ReactDiffViewer from 'react-diff-viewer';

const DiffText = ({original, denoised}) => {
    const styles = {
        marker: {
            display: 'none',
        },
        variables: {
            light: {
                addedBackground: "#fff",
                removedBackground: "#fff",
            }
        },
        content: {
            padding: '0 2px !important',
            width: '50%  !important',
            '&:after': {
                height: '0 !important'
            }
        },
        contentText: {
            color: '#172B4D !important',
            fontFamily: 'Roboto',
            fontStyle: 'normal !important',
            fontWeight: '400px !important',
            fontSize: '14px !important',
            lineHeight: '20px !important'
        }
    }

    return (
        <ReactDiffViewer
            oldValue={original}
            newValue={denoised}
            styles={styles}
            hideLineNumbers
        />
    )
}

export default DiffText