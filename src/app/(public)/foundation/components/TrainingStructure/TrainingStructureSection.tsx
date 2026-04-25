'use client';
import ProgramLevel from '../ProgramLevel';
import { useReveal } from '@/utils/useReveal';
import { useI18n } from '@/i18n/I18nProvider';

export default function TrainingStructureSection() {
  const containerRef = useReveal();
  const { t } = useI18n();
  return (
    <>
      <section
        ref={containerRef}
        className="relative py-24 bg-ignite-800 border-y border-ignite-700 overflow-hidden w-screen -mx-[calc(50vw-50%)]"
      >
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4 reveal-scale">
              <div className="w-8 h-[2px] bg-ignite-secondary"></div>
              <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
                {t('foundation.progressionSystem')}
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                {t('foundation.trainingStructurePrefix')}{' '}
                <span className="text-ignite-secondary">
                  {t('foundation.trainingStructureHighlight')}
                </span>
              </h2>
              <p className="text-ignite-gray-600 max-w-md text-sm leading-relaxed">
                {t('foundation.trainingStructureDesc')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <div className="reveal delay-100 flex">
              <ProgramLevel
                level={t('foundation.levelBasic')}
                duration={t('foundation.levelBasicDuration')}
                index={1}
                desc={t('foundation.levelBasicDesc')}
                features={[
                  t('foundation.levelBasicF1'),
                  t('foundation.levelBasicF2'),
                  t('foundation.levelBasicF3'),
                ]}
              />
            </div>
            <div className="reveal delay-200 flex">
              <ProgramLevel
                level={t('foundation.levelIntermediate')}
                duration={t('foundation.levelIntermediateDuration')}
                index={2}
                desc={t('foundation.levelIntermediateDesc')}
                features={[
                  t('foundation.levelIntermediateF1'),
                  t('foundation.levelIntermediateF2'),
                  t('foundation.levelIntermediateF3'),
                ]}
              />
            </div>
            <div className="reveal delay-300 flex">
              <ProgramLevel
                level={t('foundation.levelPro')}
                duration={t('foundation.levelProDuration')}
                index={3}
                desc={t('foundation.levelProDesc')}
                features={[
                  t('foundation.levelProF1'),
                  t('foundation.levelProF2'),
                  t('foundation.levelProF3'),
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
