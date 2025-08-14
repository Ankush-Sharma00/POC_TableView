const Cell = ({ columnIndex, rowIndex, style, data }) => {
  const { section } = data;
  let label = "";
  switch (section) {
    case "left":
      label = `L${rowIndex + 1}-${columnIndex + 1}`;
      break;
    case "middle":
      label = `M${rowIndex + 1}-${columnIndex + 1}`;
      break;
    case "right":
      label = `R${rowIndex + 1}-${columnIndex + 1}`;
      break;
    default:
      label = "";
  }

  return (
    <div className="cell" style={style}>
      {label}
</div>

  );

};
export default Cell;