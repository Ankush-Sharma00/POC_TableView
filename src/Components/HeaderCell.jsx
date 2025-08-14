const HeaderCell = ({ columnIndex, style, data }) => {
  const { section } = data;
  let label = "";
    switch (section) {
        case "left":
            label = `Left Header ${columnIndex + 1}`;
            break;
        case "middle":
            label = `Middle Header ${columnIndex + 1}`;
            break;
        case "right":
            label = `Right Header ${columnIndex + 1}`;
            break;
        default:
            label = "";
            break;
    }

  return (
    <div className="cell header" style={{ ...style, overflow: "hidden" }}>
        {label}
    </div>
  );
};

export default HeaderCell;
 