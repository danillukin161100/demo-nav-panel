import type { FC } from "react";
import type { ITreeItem } from "../../services/mock";
import "./Tree.scss";
import { TreeItem } from "../TreeItem/TreeItem";

interface TreeProps {
  items: ITreeItem[];
  subtree?: boolean;
}

export const Tree: FC<TreeProps> = ({ items, subtree }) => {
  return (
    items.length > 0 && (
      <div className="tree">
        {items.map((item) => (
          <TreeItem item={item} isSubItem={subtree} />
        ))}
      </div>
    )
  );
};
