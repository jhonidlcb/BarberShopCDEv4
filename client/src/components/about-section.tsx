import { useLanguage } from '@/hooks/use-language';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="sobre-nosotros" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-about-title">
              {t('about.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-6" data-testid="text-about-description1">
              {t('about.description1')}
            </p>
            <p className="text-muted-foreground text-lg mb-8" data-testid="text-about-description2">
              {t('about.description2')}
            </p>
            
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-years">15+</div>
                <div className="text-muted-foreground text-sm" data-testid="text-years-label">
                  {t('about.years')}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-clients">5K+</div>
                <div className="text-muted-foreground text-sm" data-testid="text-clients-label">
                  {t('about.clients')}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-satisfaction">100%</div>
                <div className="text-muted-foreground text-sm" data-testid="text-satisfaction-label">
                  {t('about.satisfaction')}
                </div>
              </div>
            </div>

            <button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors"
              data-testid="button-meet-team"
            >
              {t('about.meetTeam')}
            </button>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000" 
              alt="Maestro barbero trabajando" 
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-8 -left-8 bg-primary p-6 rounded-xl shadow-xl">
              <div className="text-primary-foreground">
                <div className="text-2xl font-bold" data-testid="text-barber-name">Carlos Silva</div>
                <div className="text-primary-foreground/80" data-testid="text-barber-title">
                  Maestro Barbero
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
