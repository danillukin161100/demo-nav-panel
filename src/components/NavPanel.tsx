import "./NavPanel.scss";
import { getData, getFavorite, getRecomended } from "../services/mock";
import { Tree } from "./Tree/Tree";
import { SplitterPanels, type PanelData } from "./SplitterPanels/SplitterPanels";

function NavPanel() {
  const { tree } = getData();
  const favorite = getFavorite();
  const recomnded = getRecomended();

  const panels: PanelData[] = [
    {
      id: "tree",
      title: "Дерево файлов",
      content: <Tree items={tree} />,
      minSize: 150,
      defaultSize: 300,
      collapsed: false,
    },
    {
      id: "favorite",
      title: "Избранное",
      content: <Tree items={favorite} />,
      minSize: 150,
      defaultSize: 200,
      collapsed: true,
    },
    {
      id: "recommended",
      title: "Рекомендуемые",
      content: <Tree items={recomnded} />,
      minSize: 150,
      defaultSize: 200,
      collapsed: true,
    },
  ];

  return (
    <div className="nav-panel">
      <SplitterPanels
      panels={panels}
      direction="vertical"
      onPanelResize={(panelId, size) => {
        console.log(`Panel ${panelId} resized to ${size}px`);
        // Здесь можно сохранять размеры в localStorage
      }}
      onPanelCollapse={(panelId, collapsed) => {
        console.log(`Panel ${panelId} ${collapsed ? "collapsed" : "expanded"}`);
        // Сохраняем состояние
      }}
    />
    </div>
  );
}

export default NavPanel;
