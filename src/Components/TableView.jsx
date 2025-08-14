import { useRef } from "react";
import { VariableSizeGrid as Grid } from "react-window";
import "./table.css";
import HeaderCell from "./HeaderCell";
import Cell from "./Cell";


const rowCount = 20;
const columnCount = 20;
const frozenLeft = 2;
const frozenRight = 2;
const rowHeight = 40;
const headerHeight = 50;

const columnWidths = new Array(columnCount).fill(100);

const getColumnWidth = (index) => columnWidths[index];

export default function TableView() {
  const middleHeaderRef = useRef();
  const middleBodyRef = useRef();

  const totalFrozenLeftWidth = Array.from({ length: frozenLeft }).reduce(
    (sum, _, i) => sum + getColumnWidth(i),
    0
  );

  const totalFrozenRightWidth = Array.from({ length: frozenRight }).reduce(
    (sum, _, i) => sum + getColumnWidth(columnCount - frozenRight + i),
    0
  );

  const totalMiddleWidth = window.innerWidth - totalFrozenLeftWidth - totalFrozenRightWidth;
  const totalHeight = window.innerHeight - headerHeight;
 

  return (
        <div>
            <div className="row">
                <Grid
                        className="headerGrid"
                        columnCount={frozenLeft}
                        columnWidth={getColumnWidth}
                        height={headerHeight}
                        rowCount={1}
                        rowHeight={() => headerHeight}
                        width={totalFrozenLeftWidth}
                        itemData={{ section: "left" }}
                >
                        {HeaderCell}
                </Grid>

                <Grid
                        ref={middleHeaderRef}
                        className="headerGrid"
                        columnCount={columnCount - frozenLeft - frozenRight}
                        columnWidth={getColumnWidth}
                        height={headerHeight}
                        rowCount={1}
                        rowHeight={() => headerHeight}
                        width={totalMiddleWidth}
                        style={{ overflow: "hidden" }}
                        itemData={{ section: "middle" }}
                >

                        {HeaderCell}
                </Grid>

                <Grid
                        className="headerGrid"
                        columnCount={frozenRight}
                        columnWidth={getColumnWidth}
                        height={headerHeight}
                        rowCount={1}
                        rowHeight={() => headerHeight}
                        width={totalFrozenRightWidth}
                        itemData={{ section: "right" }}
                >
                        {HeaderCell}
                </Grid>
            </div>

            <div className="row">
                <Grid
                        className="bodyGrid"
                        columnCount={frozenLeft}
                        columnWidth={getColumnWidth}
                        height={totalHeight}
                        rowCount={rowCount}
                        rowHeight={() => rowHeight}
                        width={totalFrozenLeftWidth}
                        itemData={{ section: "left" }}
                >
                        {Cell}
                </Grid>

                <Grid
                        ref={middleBodyRef}
                        className="bodyGrid"
                        columnCount={columnCount - frozenLeft - frozenRight}
                        columnWidth={getColumnWidth}
                        height={totalHeight}
                        rowCount={rowCount}
                        rowHeight={() => rowHeight}
                        width={totalMiddleWidth}
                        itemData={{ section: "middle" }}
                >
                        {Cell}
                </Grid>

                <Grid
                        className="bodyGrid"
                        columnCount={frozenRight}
                        columnWidth={getColumnWidth}
                        height={totalHeight}
                        rowCount={rowCount}
                        rowHeight={() => rowHeight}
                        width={totalFrozenRightWidth}
                        itemData={{ section: "right" }}
                >
                        {Cell}
                </Grid>
            </div>
        </div>

  );

}
 