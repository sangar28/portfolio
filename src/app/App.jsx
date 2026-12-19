import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '../components/common/ThemeProvider';
import { router } from './router';

export function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <RouterProvider router={router} />
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

export default App;
