import type { FC } from 'react';
import { Outlet } from 'react-router-dom';

import 'src/global.css';

export const App: FC = () => {
  return <Outlet />;
};
