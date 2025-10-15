import {
  ToggleOption,
  ToggleOptionItem,
} from "../../components/toggleOptions/ToggleOption";
import { Badge } from "@ahaui/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectData } from "../../redux/reducers/dataSlice";
import { setPagination } from "../../redux/reducers/appSlice";
import { Dropdown, Icon } from "@ahaui/react";
import dropdown from "../../assets/dropdown.svg";

const ExplorationComponent = ({ data, name, current }) => {
  const dispatch = useDispatch();
  let temp = data[name];
  let entries = Object.entries(temp);

  const [selected, setSelected] = useState(entries[0][0]);

  useEffect(() => setSelected(entries[0][0]), [current]);

  const pagination = useSelector((state) => state.app.state.pagination);

  return (
    <div className="Container">
      <div className="Grid u-justifyContentCenter u-textWhite">
        <div className="u-size8of12 Grid u-justifyContentCenter">
          {entries
            .sort((item1, item2) => {
              let a = item1[1].coverage;
              let b = item2[1].coverage;
              return a < b ? 1 : a > b ? -1 : 0;
            })
            .slice(0, pagination.explorationTopics)
            .map(([key, value]) => {
              return (
                <div
                  className={`${
                    selected === key
                      ? "u-backgroundMediumPurple "
                      : "u-backgroundDark "
                  }u-marginSmall u-roundedMedium u-flex u-flexColumn u-cursorPointer`}
                  style={{
                    maxWidth: "fit-content",
                    minHeight: "32px",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  key={key}
                  onClick={() => setSelected(key)}
                >
                  <span className="text-center u-paddingHorizontalTiny u-marginHorizontalTiny u-textNoWrap">
                    {key}
                  </span>
                </div>
              );
            })}
        </div>
      </div>
      <div className="Grid u-justifyContentCenter">
        <div className="u-size8of12 u-textRight">
          <Badge
            className="u-cursorPointer"
            variant="primary_subtle"
            onClick={() => dispatch(setPagination("explorationTopics"))}
          >
            Load more
          </Badge>
        </div>
      </div>
      <div className="Grid u-justifyContentCenter u-marginTopSmall">
        <div className="u-sizeFill u-textCenter">
          <span className="u-text200 u-textNeutral800">Select Article</span>
        </div>
      </div>
      {/*Name*/}
      <div className="Grid u-justifyContentCenter u-marginTopSmall">
        <div className="u-size8of12" style={{ paddingLeft: 0 }}>
          <span className="u-textGray u-textUppercase">Name</span>
        </div>
      </div>
      <div className="Grid u-justifyContentCenter">
        <div
          className="u-size8of12 u-border u-roundedMedium"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingRight: "0px",
          }}
        >
          <div>{selected}</div>
          <div className="u-textRight">
            <Dropdown alignRight drop="down">
              <Dropdown.Toggle className="u-textLight u-lineHeightNone">
                <div className="u-size1of12">
                  <img src={dropdown} alt="hhh" />
                </div>
              </Dropdown.Toggle>
              <Dropdown.Container className="u-paddingVerticalExtraSmall">
                {entries
                  .sort((item1, item2) => {
                    let a = item1[1].coverage;
                    let b = item2[1].coverage;
                    return a < b ? 1 : a > b ? -1 : 0;
                  })
                  .slice(0, pagination.explorationTopics)
                  .map(([key, value]) => {
                    return (
                      <Dropdown.Item onClick={() => setSelected(key)}>
                        <div
                          className={`${
                            selected === key
                              ? "u-textPurple500"
                              : "u-textNeutral700"
                          } u-marginLeftExtraSmall`}
                        >
                          {key}
                        </div>
                      </Dropdown.Item>
                    );
                  })}
              </Dropdown.Container>
            </Dropdown>
          </div>
        </div>
      </div>

      <div className="Grid u-justifyContentCenter u-marginTopSmall">
        <div className="u-sizeFill u-textCenter">
          <span className="u-text200 u-textNeutral800">
            Discovered Paraphrases
          </span>
        </div>
      </div>

      <div className="Grid u-justifyContentCenter u-marginTopSmall">
        <div
          className="u-size8of12 u-border u-borderBottomNone u-overflowHorizontalAuto sb"
          style={{
            maxHeight: 350,
          }}
        >
          <table className="u-minWidthFull">
            <tbody>
              {temp[selected]?.utterances
                ?.slice(0, pagination.discoveredParaphrases)
                ?.map((i, index) => {
                  return (
                    <tr className="hover:u-opacityThreeQuarter" key={index}>
                      <td className="u-sizeFill">{i}</td>
                    </tr>
                  );
                }) ?? <></>}
            </tbody>
          </table>
        </div>
        <div className="u-size8of12 u-textRight u-border u-borderTopNone u-paddingBottomSmall">
          <Badge
            className="u-cursorPointer"
            variant="primary_subtle"
            onClick={() => dispatch(setPagination("discoveredParaphrases"))}
          >
            Load more
          </Badge>
        </div>
      </div>
    </div>
  );
};

const ExplorationScreen = () => {
  const data = useSelector(selectData);
  return (
    <div className="u-minHeightFull u-sizeFill u-justifyContentCenter">
      <ToggleOption current="topics">
        <ToggleOptionItem
          name="topics"
          label="Topics"
          active={true}
          options={{ customSize: { w: 173 } }}
        >
          <ExplorationComponent name="topics" data={data} />
        </ToggleOptionItem>
      </ToggleOption>
    </div>
  );
};
export default ExplorationScreen;
