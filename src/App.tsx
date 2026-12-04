/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {AssetOverviewSection} from './components/AssetOverviewSection';
import {DossierModal, type DossierOrigin} from './components/DossierModal';
import {FaqSection} from './components/FaqSection';
import {FinancingContactSection} from './components/FinancingContactSection';
import {HeroSection} from './components/HeroSection';
import {LocationMapSection} from './components/LocationMapSection';
import {Navbar} from './components/Navbar';
import {PropertyCarousel} from './components/PropertyCarousel';
import {trackEvent} from './utils/analytics';

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [dossierModalOpen, setDossierModalOpen] = useState(false);
  const [dossierOrigin, setDossierOrigin] = useState<DossierOrigin>('hero');

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleOpenDossierModal = useCallback((origin: DossierOrigin) => {
    setDossierOrigin(origin);
    setDossierModalOpen(true);
    trackEvent('dossier_form_open', {origen: origin});
  }, []);

  const handleCloseDossierModal = useCallback(() => {
    setDossierModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#141619]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main>
        <HeroSection onOpenDossierModal={handleOpenDossierModal} />
        <PropertyCarousel />
        <AssetOverviewSection onOpenDossierModal={handleOpenDossierModal} />
        <LocationMapSection />
        <FaqSection />
        <FinancingContactSection onOpenDossierModal={handleOpenDossierModal} />
      </main>

      <DossierModal
        open={dossierModalOpen}
        origin={dossierOrigin}
        onClose={handleCloseDossierModal}
      />
    </div>
  );
}
