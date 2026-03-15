export function CatalogueJeuxSection() {
  return (
    <div className="flex flex-col justify-start items-start w-full px-6 md:px-12 lg:px-20 bg-slate-50">
      <div className="flex flex-col justify-start items-start w-full gap-12 px-4 py-12 md:py-20">
        <div className="flex flex-col justify-start items-start self-stretch gap-4">
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch text-2xl md:text-3xl lg:text-4xl font-bold text-center text-slate-900">
              Catalogue de jeux
            </p>
          </div>
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch text-lg text-center text-slate-600">
              Des mécaniques éprouvées pour engager vos audiences
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Card 1: Album Digital 2025 */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-full overflow-hidden rounded-lg bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <div className="relative w-full p-3 pb-0">
              <img src="/album-collection-digitale.png" className="w-full h-[219px] object-cover rounded-lg" />
              <div className="flex items-center absolute top-5 right-5 px-3 py-1 rounded-md bg-[#16A34A]">
                <p className="text-xs font-semibold text-white">STAR</p>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-2 px-4 py-4">
              <p className="self-stretch text-base font-semibold text-left text-slate-900">
                Album Digital 2025
              </p>
              <p className="self-stretch text-sm text-left text-slate-600">
                Collection de cartes avec<br />échanges et défis.
              </p>
              <div className="flex justify-start items-center gap-2 pt-2">
                <p className="text-sm font-medium text-left text-[#16A34A]">Découvrir</p>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                  <path d="M6 3.3335L10.6667 8.00016L6 12.6668" stroke="#16A34A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
          {/* Card 2: Quiz Football */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-full overflow-hidden rounded-lg bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <div className="relative w-full p-3 pb-0">
              <img src="/quiz-football.png" className="w-full h-[219px] object-cover rounded-lg" />
              <div className="flex items-center absolute top-5 right-5 px-3 py-1 rounded-md bg-slate-600">
                <p className="text-xs font-semibold text-white">BIENTÔT</p>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-2 px-4 py-4">
              <p className="self-stretch text-base font-semibold text-left text-slate-900">
                Quiz Football
              </p>
              <p className="self-stretch text-sm text-left text-slate-600">
                Questions sur l&#39;actualité et<br />l&#39;histoire du foot.
              </p>
            </div>
          </div>
          {/* Card 3: Tombola digitale */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-full overflow-hidden rounded-lg bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <div className="w-full p-3 pb-0">
              <img src="/tombola-digitale.png" className="w-full h-[219px] object-cover rounded-lg" />
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-2 px-4 py-4">
              <p className="self-stretch text-base font-semibold text-left text-slate-900">
                Tombola digitale
              </p>
              <p className="self-stretch text-sm text-left text-slate-600">
                Tirages au sort avec lots<br />sponsorisés.
              </p>
            </div>
          </div>
          {/* Card 4: Pronostics */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-full overflow-hidden rounded-lg bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <div className="w-full p-3 pb-0">
              <img src="/pronostics.png" className="w-full h-[219px] object-cover rounded-lg" />
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-2 px-4 py-4">
              <p className="self-stretch text-base font-semibold text-left text-slate-900">
                Pronostics
              </p>
              <p className="self-stretch text-sm text-left text-slate-600">
                Prédictions de matchs et<br />classements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
