import Spline from '@splinetool/react-spline';

const SPLINE_SCENE = 'https://prod.spline.design/mwuL7nBMo0q-Ko2c/scene.splinecode';

export default function SplineBackground() {
  return (
    <>
      <div className="fixed inset-0 z-0 h-screen w-full">
        <Spline scene={SPLINE_SCENE} />
      </div>
      {/* Single overlay for readability - keeps 3D visible, embedded look */}
      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: 'linear-gradient(180deg, rgba(5,6,15,0.25) 0%, rgba(5,6,15,0.35) 50%, rgba(5,6,15,0.5) 100%)',
        }}
        aria-hidden
      />
    </>
  );
}
