export function CatalogueJeuxSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-20 bg-slate-50">
      <div className="flex flex-col justify-start items-start self-stretch gap-12 px-4 py-20">
        <div className="flex flex-col justify-start items-start self-stretch gap-4">
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch w-[1248px] text-4xl font-bold text-center text-slate-900">
              Catalogue de jeux
            </p>
          </div>
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch w-[1248px] text-lg text-center text-slate-600">
              Des mécaniques éprouvées pour engager vos audiences
            </p>
          </div>
        </div>
        <div className="flex justify-center items-start self-stretch gap-6">
          {/* Card 1: Album Digital 2025 */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-[294px] relative overflow-hidden p-px rounded bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <div className="flex flex-col justify-start items-start self-stretch relative overflow-hidden">
              <img src="/album-collection-digitale.png" className="w-full h-[219px] object-cover" />
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-2 p-6">
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-base font-semibold text-left text-slate-900">
                  Album Digital 2025
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-sm text-left text-slate-600">
                  Collection de cartes avec<br />échanges et défis.
                </p>
              </div>
              <div className="flex justify-start items-center self-stretch relative gap-2 pt-2">
                <p className="text-sm font-medium text-left text-green-600">
                  Découvrir
                </p>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 relative"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M6 3.3335L10.6667 8.00016L6 12.6668"
                    stroke="#16A34A"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start absolute left-[242.47px] top-[-3px] px-3 py-1 rounded-bl-lg bg-gradient-to-r from-green-600 to-[#0b6b3a]">
              <p className="text-xs font-semibold text-left text-white">
                STAR
              </p>
            </div>
          </div>
          {/* Card 2: Quiz Football */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-[294px] relative overflow-hidden p-px rounded bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <img src="/quiz-football.png" className="w-full h-[219px] object-cover" />
            <div className="flex flex-col justify-start items-start self-stretch gap-2 p-6">
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-base font-semibold text-left text-slate-900">
                  Quiz Football
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-sm text-left text-slate-600">
                  Questions sur l&#39;actualité et<br />l&#39;histoire du foot.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start absolute left-[223.47px] top-[-3px] px-3 py-1 rounded-bl-lg bg-slate-600">
              <p className="text-xs font-semibold text-left text-white">
                BIENTÔT
              </p>
            </div>
          </div>
          {/* Card 3: Tombola digitale */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-[294px] relative overflow-hidden p-px rounded bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <img src="/tombola-digitale.png" className="w-full h-[219px] object-cover" />
            <div className="flex flex-col justify-start items-start self-stretch gap-2 p-6">
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-base font-semibold text-left text-slate-900">
                  Tombola digitale
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-sm text-left text-slate-600">
                  Tirages au sort avec lots<br />sponsorisés.
                </p>
              </div>
            </div>
          </div>
          {/* Card 4: Pronostics */}
          <div
            className="flex flex-col justify-start items-start self-stretch w-[294px] relative overflow-hidden p-px rounded bg-white border border-slate-200"
            style={{ boxShadow: "0px 1px 2px 0 rgba(0,0,0,0.05)" }}
          >
            <img src="/pronostics.png" className="w-full h-[219px] object-cover" />
            <div className="flex flex-col justify-start items-start self-stretch gap-2 p-6">
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-base font-semibold text-left text-slate-900">
                  Pronostics
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch w-[244px] text-sm text-left text-slate-600">
                  Prédictions de matchs et<br />classements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
