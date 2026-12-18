import { Box } from "@mui/material";
import { path } from "../constants";

const switchImages = (month: number) => {
  switch (month) {
    case 11:
    case 0:
    case 1:
      return (
        <img
          id="snowy"
          src={path + "ded-snowy0.png"}
          style={{
            paddingTop: "0.5rem",
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 164,
          }}
          title="snowy"
        />
      );
    default:
      return (
        <img
          id="oven"
          src={path + "pokerface-microwave-oven.png"}
          style={{
            paddingTop: "0.5rem",
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 164,
          }}
          title="oven"
        />
      );
  }
};

const Thematicimages = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth(); // getMonth() returns a zero-based value (where zero indicates the first month of the year)

  return <Box sx={{ position: "sticky", top: "12rem" }}>{switchImages(currentMonth)}</Box>;
};

export default Thematicimages;
