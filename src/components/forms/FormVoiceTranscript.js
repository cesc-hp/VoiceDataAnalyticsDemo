import { Card, Form, Icon } from "@ahaui/react";
import FileLoader from "../FileLoader";
import { useDispatch, useSelector } from "react-redux";
import {
  getShouldRender,
  selectData,
  setData,
} from "../../redux/reducers/dataSlice";

const FormVoiceTranscript = () => {
  const data = useSelector(selectData);
  const shouldRender = useSelector(getShouldRender);
  const dispatch = useDispatch();
  const onChangeFile = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileReader = new FileReader();
      fileReader.readAsText(file, "UTF-8");
      fileReader.onload = (e) => {
        const target = e.target;
        const result = target?.result;
        dispatch(setData({ fileName: file.name, typeData: 'voice' , ...JSON.parse(result) }));
      };
    }
  };

  return (
    <div className="Grid">
      <div className="u-size5of10">
        <Card body className="u-heightFull u-textLeft u-roundedLarge">
          <div className="Grid  u-marginSmall">
            <div className="u-sizeFill u-textCenter">
              <span className="u-paddingLarge u-text300 u-fontMedium">
                Upload
              </span>
            </div>
          </div>
          <Form.Group controlId="companyName">
            <Form.Label className="u-textGray">
              Company Name{" "}
              <Icon name="informationCircleOutline" size="extraSmall" />
            </Form.Label>
            <Form.Input type="text" defaultValue="Content" />
          </Form.Group>

          <Form.Group controlId="subdomain">
            <Form.Label className="u-textGray">Got It Subdomain</Form.Label>
            <Form.InputGroup>
              <Form.Input type="text" defaultValue="Content" />
              <Form.InputGroup.Append>
                <Form.InputGroup.Text>.bot-it.ia</Form.InputGroup.Text>
              </Form.InputGroup.Append>
            </Form.InputGroup>
          </Form.Group>

          <Form.Group controlId="botName">
            <Form.Label className="u-textGray">Bot Name</Form.Label>
            <Form.Input type="text" defaultValue="Content" />
          </Form.Group>

          <FileLoader onChange={onChangeFile} accept=".json">
            Upload Json *
            {shouldRender && (
              <>
                &nbsp;
                <Icon name="attachSpreadsheet" />
              </>
            )}
          </FileLoader>

          <div className="u-maxWidthFull">
            <pre>{shouldRender ? data.fileName : ""}</pre>
          </div>
        </Card>
      </div>
      <div className="u-size5of10">
        <Card body className="u-heightFull u-textLeft u-roundedLarge">
          <div className="Grid u-marginSmall">
            <div className="u-sizeFill u-textCenter">
              <span className="u-paddingLarge u-text500 u-fontMedium">
                AWS S3 Path to Transcriptions*
              </span>
            </div>
          </div>

          <Form.Group controlId="sThreePath">
            <Form.Label className="u-textGray">s3 path</Form.Label>
            <Form.InputGroup className="u-marginBottomSmall">
              <Form.InputGroup.Prepend>
                <Form.InputGroup.Text>s3://</Form.InputGroup.Text>
              </Form.InputGroup.Prepend>
              <Form.Input type="text" />
            </Form.InputGroup>
          </Form.Group>

          <Form.Group controlId="accessKey">
            <Form.Label className="u-textGray">Access Key</Form.Label>
            <Form.Input type="text" />
          </Form.Group>

          <Form.Group controlId="secretAccessKey">
            <Form.Label className="u-textGray">
              Secret Access Key (
              <a className="u-textLink" href="#" title="How to find your key">
                How to find your key
              </a>
              )
            </Form.Label>
            <Form.Input type="text" />
          </Form.Group>

          <Form.Group controlId="dateRange">
            <Form.Label>Select</Form.Label>
            <Form.Select>
              <option>Last month</option>
              <option>Last 3 months</option>
              <option>Last 6 months</option>
              <option>Last year</option>
              <option>Last 2 years</option>
            </Form.Select>
          </Form.Group>

          <Form.Group>
            <Form.Label>
              <a className="u-textLink" href="#" title="Contact us!">
                Have transcriptions somewhere else? Contact Got It
              </a>
            </Form.Label>
          </Form.Group>
        </Card>
      </div>
    </div>
  );
};

export default FormVoiceTranscript
