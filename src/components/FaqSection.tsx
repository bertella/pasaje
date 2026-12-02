import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/assetData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <section
      id="preguntas-frecuentes"
      className="border-b border-[#E2E0DA] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C2451F]">
              04 · Preguntas frecuentes
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141619] sm:text-4xl leading-[1.12]"
              style={{textWrap: 'balance'}}
            >
              Consultas habituales sobre la compra en bloque
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4F56]">
              Modalidad de venta del edificio completo, contenido del dossier y
              coordinación de visitas en Bv. San Juan 600.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E0DA] rounded-xl border border-[#E2E0DA] bg-[#FAF9F6]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2451F]"
                  >
                    <h3 className="font-display text-base font-bold text-[#141619] sm:text-lg">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C2451F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4B4F56]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
