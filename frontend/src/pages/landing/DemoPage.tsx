import { DemoNextSteps } from '@/components/landing/demo/DemoNextSteps';
import { DemoVideo } from '@/components/landing/demo/DemoVideo';

// `/demo`: el video directo, sin pedir datos.
export const DemoPage = () => {
  return (
    <>
      <DemoVideo />
      <DemoNextSteps />
    </>
  );
};
