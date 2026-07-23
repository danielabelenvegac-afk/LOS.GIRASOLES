import React, { useState } from 'react';
import { Logo, IsotipoSVG } from './Logo';
import { Sparkles, Check, Copy } from 'lucide-react';

export const BrandIdentityShowcase: React.FC = () => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    { name: 'Verde Oscuro', hex: '#556B2F', usage: 'Color Primario Tipográfico y Encabezados' },
    { name: 'Verde Oliva', hex: '#6B8E23', usage: 'Subtítulos, Detalles y Acentos Secundarios' },
    { name: 'Amarillo Girasol', hex: '#F4C542', usage: 'Isotipo Principal, Botones y Destacados' },
    { name: 'Blanco Puro', hex: '#FFFFFF', usage: 'Fondo de Sitios, Iconos Internos y Contrastes' },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <section className="py-16 bg-stone-50 border-t border-stone-200" id="identidad-de-marca">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center space-x-1.5 bg-[#556B2F]/10 text-[#556B2F] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Manual de Identidad Visual</span>
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-stone-900">
            Logotipo & Especificaciones de Marca
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Un diseño de boutique de moda premium, minimalista y atemporal inspirado en el girasol geométrico, la moda sostenible y los valores de accesibilidad.
          </p>
          <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
        </div>

        {/* Brand Palette Grid */}
        <div className="mb-12 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-xs">
          <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center justify-between">
            <span>Paleta Oficial de Colores</span>
            <span className="text-xs text-stone-500 font-normal">Clic en la tarjeta para copiar el código HEX</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colors.map((c) => (
              <button
                key={c.hex}
                onClick={() => handleCopy(c.hex)}
                className="group text-left p-4 rounded-xl border border-stone-200 hover:border-[#556B2F] transition-all bg-stone-50/50 hover:bg-white hover:shadow-sm"
              >
                <div
                  className="w-full h-16 rounded-lg mb-3 shadow-inner flex items-end justify-end p-2"
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="bg-black/30 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-xs font-mono">
                    {c.hex}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900 text-sm">{c.name}</span>
                  {copiedColor === c.hex ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
                <p className="text-stone-500 text-xs mt-1">{c.usage}</p>
              </button>
            ))}
          </div>
        </div>

        {/* 7 Required Variants Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. Logo Horizontal */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#556B2F] bg-[#556B2F]/10 px-2.5 py-1 rounded-md">
                1. Logo Horizontal
              </span>
              <p className="text-xs text-stone-500 mt-2 mb-6">
                Optimizado para la barra de navegación del sitio web y firmas digitales.
              </p>
            </div>
            <div className="p-6 bg-stone-50 rounded-xl border border-stone-200/60 flex items-center justify-center min-h-[120px]">
              <Logo variant="horizontal" size="md" theme="light" />
            </div>
          </div>

          {/* 2. Logo Vertical / Stacked */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#556B2F] bg-[#556B2F]/10 px-2.5 py-1 rounded-md">
                2. Logo Vertical
              </span>
              <p className="text-xs text-stone-500 mt-2 mb-6">
                Diseñado para portadas, pie de página, tarjetas de presentación y empaques.
              </p>
            </div>
            <div className="p-6 bg-stone-50 rounded-xl border border-stone-200/60 flex items-center justify-center min-h-[140px]">
              <Logo variant="stacked" size="lg" theme="light" />
            </div>
          </div>

          {/* 3. Solo Isotipo */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#556B2F] bg-[#556B2F]/10 px-2.5 py-1 rounded-md">
                3. Solo Isotipo
              </span>
              <p className="text-xs text-stone-500 mt-2 mb-6">
                Emblema minimalista simétrico para redes sociales y marcas de agua.
              </p>
            </div>
            <div className="p-6 bg-stone-50 rounded-xl border border-stone-200/60 flex items-center justify-center min-h-[120px]">
              <Logo variant="emblem" size="lg" />
            </div>
          </div>

          {/* 4. Versión Monocromática */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#556B2F] bg-[#556B2F]/10 px-2.5 py-1 rounded-md">
                4. Versión Monocromática
              </span>
              <p className="text-xs text-stone-500 mt-2 mb-6">
                Aplicación a un solo tono (Verde Oscuro) para impresiones o grabados.
              </p>
            </div>
            <div className="p-6 bg-stone-50 rounded-xl border border-stone-200/60 flex items-center justify-center min-h-[120px]">
              <Logo variant="monochrome" monochromeColor="#556B2F" size="md" />
            </div>
          </div>

          {/* 5. Versión para Fondo Oscuro */}
          <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800 shadow-xs flex flex-col justify-between text-white">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F4C542] bg-[#F4C542]/20 px-2.5 py-1 rounded-md">
                5. Fondo Oscuro
              </span>
              <p className="text-xs text-stone-400 mt-2 mb-6">
                Diseño optimizado para modo nocturno y fondos oscuros.
              </p>
            </div>
            <div className="p-6 bg-stone-950 rounded-xl border border-stone-800 flex items-center justify-center min-h-[120px]">
              <Logo variant="horizontal" size="md" theme="dark" />
            </div>
          </div>

          {/* 6. Versión para Fondo Blanco & 7. Favicon Cuadrado */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#556B2F] bg-[#556B2F]/10 px-2.5 py-1 rounded-md">
                6. Fondo Blanco & 7. Favicon
              </span>
              <p className="text-xs text-stone-500 mt-2 mb-6">
                Versión sobre lienzo blanco puro e icono cuadrado comprimido (16x16 / 32x32).
              </p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-stone-200/60 flex items-center justify-around min-h-[120px]">
              {/* Fondo Blanco */}
              <div className="text-center">
                <Logo variant="horizontal" size="sm" theme="light" />
                <span className="text-[10px] text-stone-400 mt-1 block">Fondo Blanco</span>
              </div>
              {/* Favicon */}
              <div className="text-center">
                <div className="w-12 h-12">
                  <Logo variant="favicon" />
                </div>
                <span className="text-[10px] text-stone-400 mt-1 block">Favicon</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
