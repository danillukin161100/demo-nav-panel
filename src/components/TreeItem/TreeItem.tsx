import { useState, type FC } from "react";
import "./TreeItem.scss";
import type { ITreeItem } from "../../services/mock";
import { Tree } from "../Tree/Tree";

interface TreeItemProps {
  item: ITreeItem;
  isSubItem?: boolean;
}

export const TreeItem: FC<TreeItemProps> = ({ item, isSubItem }) => {
  const [isShowChildren, setIsShowChildren] = useState<boolean>(false);

  return (
    <div className={`tree-item ${isSubItem ? "tree-item--sub-item" : ""}`}>
      <span
        className="tree-item__name"
        onClick={() => setIsShowChildren(!isShowChildren)}
      >
        {item.children ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className={`tree-item__icon ${!isShowChildren ? "tree-item__icon--close" : ""}`}
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="tree-item__icon"
            viewBox="0 0 16 16"
          >
            <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M5.057 6h5.886L11 8h-.5c-.18-1.096-.356-1.192-1.694-1.235l-.298-.01v5.09c0 .47.1.582.903.655v.5H6.59v-.5c.799-.073.898-.184.898-.654V6.755l-.293.01C5.856 6.808 5.68 6.905 5.5 8H5z" />
          </svg>
        )}
        {item.name}
      </span>
      {isShowChildren && item.children && item.children.length > 0 && (
        <Tree items={item.children} subtree={true} />
      )}
    </div>
  );
};
