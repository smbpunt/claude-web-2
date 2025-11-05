'use client';

import LiquidGlass from 'liquid-glass-react';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <main className="flex flex-col items-center justify-center gap-12 px-6 py-24">
        {/* Hero Section */}
        <div className="flex flex-col items-center gap-8 text-center">
          {/* Company Name Placeholder */}
          <h1 className="text-6xl font-bold text-white tracking-tight md:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Company Name
            </span>
          </h1>

          <p className="max-w-2xl text-xl text-gray-300 leading-relaxed">
            Découvrez nos services exceptionnels et transformez votre vision en réalité
          </p>
        </div>

        {/* Liquid Glass Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <LiquidGlass
            displacementScale={64}
            blurAmount={0.1}
            saturation={130}
            aberrationIntensity={2}
            elasticity={0.35}
            cornerRadius={100}
            padding="16px 32px"
            onClick={() => console.log('Services clicked')}
          >
            <span className="text-white font-semibold text-lg">Services</span>
          </LiquidGlass>

          <LiquidGlass
            displacementScale={64}
            blurAmount={0.1}
            saturation={130}
            aberrationIntensity={2}
            elasticity={0.35}
            cornerRadius={100}
            padding="16px 32px"
            onClick={() => console.log('Contact clicked')}
          >
            <span className="text-white font-semibold text-lg">Contact</span>
          </LiquidGlass>

          <LiquidGlass
            displacementScale={64}
            blurAmount={0.1}
            saturation={130}
            aberrationIntensity={2}
            elasticity={0.35}
            cornerRadius={100}
            padding="16px 32px"
            onClick={() => console.log('Avant/après clicked')}
          >
            <span className="text-white font-semibold text-lg">Avant/après</span>
          </LiquidGlass>

          <LiquidGlass
            displacementScale={64}
            blurAmount={0.1}
            saturation={130}
            aberrationIntensity={2}
            elasticity={0.35}
            cornerRadius={100}
            padding="16px 32px"
            onClick={() => console.log('Todo clicked')}
          >
            <span className="text-white font-semibold text-lg">Todo</span>
          </LiquidGlass>
        </div>
      </main>
    </div>
  );
}
