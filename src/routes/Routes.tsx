import {Routes, Route, BrowserRouter} from 'react-router-dom'
import routes from './routesHelper';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path={routes.hero.path} element={routes.hero.element} />
        <Route path={routes.recording.path} element={routes.recording.element} />
      </Routes>
    </BrowserRouter>
  );
}
