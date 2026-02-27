import React, { useState, useRef, useEffect, type ReactNode, useCallback } from "react";
import "./SplitterPanels.scss";

export interface PanelData {
  id: string;
  title: string;
  content: ReactNode;
  collapsed?: boolean;
  minSize?: number;
  defaultSize?: number;
}

interface SplitterPanelsProps {
  panels: PanelData[];
  direction?: "vertical" | "horizontal";
  onPanelResize?: (panelId: string, size: number) => void;
  onPanelCollapse?: (panelId: string, collapsed: boolean) => void;
}

export const SplitterPanels: React.FC<SplitterPanelsProps> = ({
  panels,
  direction = "vertical",
  onPanelResize,
  onPanelCollapse,
}) => {
  const [panelStates, setPanelStates] = useState(() =>
    panels.map((panel) => ({
      ...panel,
      size: panel.defaultSize || 200,
      collapsed: panel.collapsed || false,
    })),
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const activeResizeRef = useRef<{
    index: number;
    startPos: number;
    startSize: number;
    nextStartSize: number;
  } | null>(null);

  // Расчет доступного пространства
  const getAvailableSpace = useCallback(() => {
    if (!containerRef.current) return 0;
    return direction === "vertical"
      ? containerRef.current.clientHeight
      : containerRef.current.clientWidth;
  }, [direction]);

  // Пересчет размеров при изменении состояния
  const redistributeSpace = useCallback((panels: typeof panelStates) => {
    const available = getAvailableSpace();
    const expandedPanels = panels.filter((p) => !p.collapsed);

    if (expandedPanels.length === 0) return panels;

    const totalExpandedSize = expandedPanels.reduce(
      (sum, p) => sum + p.size,
      0,
    );
    const ratio = available / totalExpandedSize;

    return panels.map((panel) => {
      if (!panel.collapsed) {
        return {
          ...panel,
          size: Math.max(panel.minSize || 100, panel.size * ratio),
        };
      }
      return panel;
    });
  }, [getAvailableSpace]);

  // Обработка изменения размера
  const handleResizeStart = (index: number, e: React.MouseEvent) => {
    e.preventDefault();

    const nextPanel = panelStates[index + 1];
    if (!nextPanel || nextPanel.collapsed) return;

    const startPos = direction === "vertical" ? e.clientY : e.clientX;

    activeResizeRef.current = {
      index,
      startPos,
      startSize: panelStates[index].size,
      nextStartSize: nextPanel.size,
    };

    document.addEventListener("mousemove", handleResizeMove);
    document.addEventListener("mouseup", handleResizeEnd);
  };

  const handleResizeMove = (e: MouseEvent) => {
    if (!activeResizeRef.current || !containerRef.current) return;

    const { index, startPos, startSize, nextStartSize } =
      activeResizeRef.current;
    const currentPos = direction === "vertical" ? e.clientY : e.clientX;
    const delta = currentPos - startPos;

    const minSize = panelStates[index].minSize || 100;
    const nextMinSize = panelStates[index + 1].minSize || 100;

    let newSize = Math.max(minSize, startSize + delta);
    let newNextSize = Math.max(nextMinSize, nextStartSize - delta);

    // Проверка, не вышли ли за пределы
    const available = getAvailableSpace();
    const totalSize = newSize + newNextSize;

    if (totalSize > available) {
      const excess = totalSize - available;
      newSize -= excess / 2;
      newNextSize -= excess / 2;
    }

    setPanelStates((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], size: newSize };
      updated[index + 1] = { ...updated[index + 1], size: newNextSize };
      return updated;
    });

    onPanelResize?.(panelStates[index].id, newSize);
    onPanelResize?.(panelStates[index + 1].id, newNextSize);
  };

  const handleResizeEnd = () => {
    activeResizeRef.current = null;
    document.removeEventListener("mousemove", handleResizeMove);
    document.removeEventListener("mouseup", handleResizeEnd);
  };

  // Сворачивание/разворачивание панели
  const toggleCollapse = (index: number) => {
    setPanelStates((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        collapsed: !updated[index].collapsed,
      };

      // Перераспределяем пространство
      return redistributeSpace(updated);
    });

    onPanelCollapse?.(panelStates[index].id, !panelStates[index].collapsed);
  };

  // Эффект для перераспределения при изменении размера контейнера
  useEffect(() => {
    const handleResize = () => {
      setPanelStates((prev) => redistributeSpace(prev));
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [redistributeSpace]);

  return (
    <div
      ref={containerRef}
      className={`vscode-panels vscode-panels-${direction}`}
      style={{ height: "100%", width: "100%" }}
    >
      {panelStates.map((panel, index) => (
        <React.Fragment key={panel.id}>
          <div
            className={`vscode-panel ${panel.collapsed ? "collapsed" : ""}`}
            style={{
              [direction === "vertical" ? "height" : "width"]: panel.collapsed
                ? "40px"
                : `${panel.size}px`,
            }}
          >
            <div className="panel-header" onClick={() => toggleCollapse(index)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className={`collapse-icon ${!panel.collapsed ? "" : "collapsed"}`}
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                />
              </svg>
              <span className="panel-title">{panel.title}</span>
            </div>
            {!panel.collapsed && (
              <div className="panel-content">{panel.content}</div>
            )}
          </div>

          {index < panelStates.length - 1 && (
            <div
              className={`panel-resize-handle panel-resize-handle-${direction}`}
              onMouseDown={(e) => handleResizeStart(index, e)}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
