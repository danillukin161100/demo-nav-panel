import { useState, type FC, type ReactNode } from "react";
import "./NavPanelGroup.scss";
import { Splitter } from "../Splitter/Splitter";

export interface NavPanelGroupProps {
  name: string;
  parentHeight?: number;
  defaultExpand?: boolean;
  children: ReactNode;
}

export const NavPanelGroup: FC<NavPanelGroupProps> = ({
  name,
  children,
  parentHeight,
  defaultExpand = false,
}) => {
  const [isExpand, setExpand] = useState<boolean>(defaultExpand);

  return (
    <Splitter parentHeight={parentHeight}>
      <div className="nav-panel__group">
        <div
          className="nav-panel__group__title"
          onClick={() => setExpand(!isExpand)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className={`nav-panel__group__icon ${!isExpand ? "nav-panel__group__icon--close" : ""}`}
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
            />
          </svg>
          {name}
        </div>
        {isExpand && (
          <div className="nav-panel__group__content">{children}</div>
        )}
      </div>
    </Splitter>
  );
};
