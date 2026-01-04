import ScreenRecorder from "../pages/ScreenRecorder";
import Hero from "../pages/Hero";

const routes = {
  hero: {
    path: "/",
    element: <Hero/>,
  },
  recording: {
    path: "/recording",
    element: <ScreenRecorder/> ,
  },
};

export default routes