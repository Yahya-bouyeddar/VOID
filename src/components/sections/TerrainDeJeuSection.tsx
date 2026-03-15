import { Button } from "../ui/Button";

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" preserveAspectRatio="none">
    <path d="M5.33333 4.66667V2M10.6667 4.66667V2M4.66667 7.33333H11.3333M3.33333 14H12.6667C13.0203 14 13.3594 13.8595 13.6095 13.6095C13.8595 13.3594 14 13.0203 14 12.6667V4.66667C14 4.31304 13.8595 3.97391 13.6095 3.72386C13.3594 3.47381 13.0203 3.33333 12.6667 3.33333H3.33333C2.97971 3.33333 2.64057 3.47381 2.39052 3.72386C2.14048 3.97391 2 4.31304 2 4.66667V12.6667C2 13.0203 2.14048 13.3594 2.39052 13.6095C2.64057 13.8595 2.97971 14 3.33333 14Z" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function TerrainDeJeuSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-24 py-[81px] bg-gradient-to-b from-white to-neutral-100 border border-black/10">
      <div className="flex justify-center items-center self-stretch relative gap-16">
        <div className="flex flex-col justify-start items-start w-[592px] px-[72px]">
          <div className="flex flex-col justify-start items-start self-stretch relative">
            <img
              className="w-[447.98px] h-[597.23px] relative overflow-hidden rounded object-cover"
              style={{
                boxShadow:
                  "0px 20px 25px -5px rgba(0,0,0,0.1), 0px 8px 10px -6px rgba(0,0,0,0.1)",
              }}
              src="/fans-football-smartphones.png"
              alt=""
            />
            <div className="w-[448px] h-[597.23px] absolute left-0 top-0 overflow-hidden rounded bg-white/0" />
          </div>
        </div>
        <div className="w-[592px] h-[561px] relative">
          <div className="flex justify-start items-center absolute left-0 top-0 gap-2 px-3 py-1 rounded-full bg-green-100">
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
                d="M6 8L7.33333 9.33333L10 6.66667M14 8C14 8.78793 13.8448 9.56815 13.5433 10.2961C13.2417 11.0241 12.7998 11.6855 12.2426 12.2426C11.6855 12.7998 11.0241 13.2417 10.2961 13.5433C9.56815 13.8448 8.78793 14 8 14C7.21207 14 6.43185 13.8448 5.7039 13.5433C4.97595 13.2417 4.31451 12.7998 3.75736 12.2426C3.20021 11.6855 2.75825 11.0241 2.45672 10.2961C2.15519 9.56815 2 8.78793 2 8C2 6.4087 2.63214 4.88258 3.75736 3.75736C4.88258 2.63214 6.4087 2 8 2C9.5913 2 11.1174 2.63214 12.2426 3.75736C13.3679 4.88258 14 6.4087 14 8Z"
                stroke="#0B6B3A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-sm font-medium text-left text-[#0b6b3a]">
              Solution complète
            </p>
          </div>
          <div className="flex flex-col justify-start items-start w-[592px] absolute left-0 top-[45px]">
            <p className="text-4xl font-bold text-left text-slate-900">
              <span className="text-4xl font-bold text-left text-slate-900">
                Le terrain de jeu digital de votre
              </span>
              <br />
              <span className="text-4xl font-bold text-left text-slate-900">
                marque
              </span>
            </p>
          </div>
          <div className="flex flex-col justify-start items-start w-[592px] absolute left-0 top-[141px]">
            <p className="text-lg text-left text-slate-600">
              <span className="text-lg text-left text-slate-600">
                YouCanWin transforme vos produits en expériences interactives.
              </span>
              <br />
              <span className="text-lg text-left text-slate-600">
                Chaque achat devient une opportunité d'engagement avec vos
              </span>
              <br />
              <span className="text-lg text-left text-slate-600">
                consommateurs.
              </span>
            </p>
          </div>
          <div className="flex flex-col justify-start items-start w-[592px] absolute left-0 top-[257px] gap-4">
            {/* Activation instantanée */}
            <div className="flex justify-start items-start self-stretch gap-4">
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex justify-center items-center w-10 h-10 relative rounded bg-green-50">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 relative"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M10 15H10.0083M6.66667 17.5H13.3333C13.7754 17.5 14.1993 17.3244 14.5118 17.0118C14.8244 16.6993 15 16.2754 15 15.8333V4.16667C15 3.72464 14.8244 3.30072 14.5118 2.98816C14.1993 2.67559 13.7754 2.5 13.3333 2.5H6.66667C6.22464 2.5 5.80072 2.67559 5.48816 2.98816C5.17559 3.30072 5 3.72464 5 4.16667V15.8333C5 16.2754 5.17559 16.6993 5.48816 17.0118C5.80072 17.3244 6.22464 17.5 6.66667 17.5Z"
                      stroke="#16A34A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-base font-semibold text-left text-slate-900">
                    Activation instantanée
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-sm text-left text-slate-600">
                    QR codes uniques sur chaque produit
                  </p>
                </div>
              </div>
            </div>
            {/* Collection digitale */}
            <div className="flex justify-start items-start self-stretch gap-4">
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex justify-center items-center w-10 h-10 relative rounded bg-green-50">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 relative"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M15.8333 9.16667H4.16667M15.8333 9.16667C16.2754 9.16667 16.6993 9.34226 17.0118 9.65482C17.3244 9.96738 17.5 10.3913 17.5 10.8333V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V10.8333C2.5 10.3913 2.67559 9.96738 2.98816 9.65482C3.30072 9.34226 3.72464 9.16667 4.16667 9.16667M15.8333 9.16667V7.5C15.8333 7.05797 15.6577 6.63405 15.3452 6.32149C15.0326 6.00893 14.6087 5.83333 14.1667 5.83333M4.16667 9.16667V7.5C4.16667 7.05797 4.34226 6.63405 4.65482 6.32149C4.96738 6.00893 5.39131 5.83333 5.83333 5.83333M14.1667 5.83333V4.16667C14.1667 3.72464 13.9911 3.30072 13.6785 2.98816C13.366 2.67559 12.942 2.5 12.5 2.5H7.5C7.05797 2.5 6.63405 2.67559 6.32149 2.98816C6.00893 3.30072 5.83333 3.72464 5.83333 4.16667V5.83333M14.1667 5.83333H5.83333"
                      stroke="#16A34A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-base font-semibold text-left text-slate-900">
                    Collection digitale
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-sm text-left text-slate-600">
                    Cartes de joueurs, raretés, échanges
                  </p>
                </div>
              </div>
            </div>
            {/* Récompenses exclusives */}
            <div className="flex justify-start items-start self-stretch gap-4">
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex justify-center items-center w-10 h-10 relative rounded bg-green-50">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 relative"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M10 6.66667V17.5M10 6.66667V5C10 4.67037 10.0977 4.34813 10.2809 4.07405C10.464 3.79997 10.7243 3.58635 11.0289 3.4602C11.3334 3.33406 11.6685 3.30105 11.9918 3.36536C12.3151 3.42967 12.6121 3.5884 12.8452 3.82149C13.0783 4.05458 13.237 4.35155 13.3013 4.67485C13.3656 4.99815 13.3326 5.33326 13.2065 5.63781C13.0803 5.94235 12.8667 6.20265 12.5926 6.38578C12.3185 6.56892 11.9963 6.66667 11.6667 6.66667H10ZM10 6.66667V4.58333C10 4.17129 9.87781 3.7685 9.6489 3.4259C9.41998 3.08329 9.0946 2.81627 8.71392 2.65859C8.33324 2.5009 7.91436 2.45965 7.51023 2.54003C7.1061 2.62042 6.73489 2.81884 6.44353 3.1102C6.15217 3.40155 5.95375 3.77277 5.87336 4.1769C5.79298 4.58102 5.83423 4.99991 5.99192 5.38059C6.1496 5.76127 6.41663 6.08664 6.75923 6.31556C7.10183 6.54448 7.50462 6.66667 7.91667 6.66667H10ZM4.16667 10H15.8333M4.16667 10C3.72464 10 3.30072 9.82441 2.98816 9.51184C2.67559 9.19928 2.5 8.77536 2.5 8.33333C2.5 7.89131 2.67559 7.46738 2.98816 7.15482C3.30072 6.84226 3.72464 6.66667 4.16667 6.66667H15.8333C16.2754 6.66667 16.6993 6.84226 17.0118 7.15482C17.3244 7.46738 17.5 7.89131 17.5 8.33333C17.5 8.77536 17.3244 9.19928 17.0118 9.51184C16.6993 9.82441 16.2754 10 15.8333 10M4.16667 10V15.8333C4.16667 16.2754 4.34226 16.6993 4.65482 17.0118C4.96738 17.3244 5.39131 17.5 5.83333 17.5H14.1667C14.6087 17.5 15.0326 17.3244 15.3452 17.0118C15.6577 16.6993 15.8333 16.2754 15.8333 15.8333V10"
                      stroke="#16A34A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-base font-semibold text-left text-slate-900">
                    Récompenses exclusives
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-sm text-left text-slate-600">
                    Tirages au sort, lots partenaires, expériences VIP
                  </p>
                </div>
              </div>
            </div>
            {/* Analytics avancés */}
            <div className="flex justify-start items-start self-stretch gap-4">
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex justify-center items-center w-10 h-10 relative rounded bg-green-50">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 relative"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M7.5 15.8333V10.8333C7.5 10.3913 7.3244 9.96738 7.01184 9.65482C6.69928 9.34226 6.27536 9.16667 5.83333 9.16667H4.16667C3.72464 9.16667 3.30072 9.34226 2.98816 9.65482C2.67559 9.96738 2.5 10.3913 2.5 10.8333V15.8333C2.5 16.2754 2.67559 16.6993 2.98816 17.0118C3.30072 17.3244 3.72464 17.5 4.16667 17.5H5.83333C6.27536 17.5 6.69928 17.3244 7.01184 17.0118C7.3244 16.6993 7.5 16.2754 7.5 15.8333ZM7.5 15.8333V7.5C7.5 7.05797 7.67559 6.63405 7.98816 6.32149C8.30072 6.00893 8.72464 5.83333 9.16667 5.83333H10.8333C11.2754 5.83333 11.6993 6.00893 12.0118 6.32149C12.3244 6.63405 12.5 7.05797 12.5 7.5V15.8333M7.5 15.8333C7.5 16.2754 7.67559 16.6993 7.98816 17.0118C8.30072 17.3244 8.72464 17.5 9.16667 17.5H10.8333C11.2754 17.5 11.6993 17.3244 12.0118 17.0118C12.3244 16.6993 12.5 16.2754 12.5 15.8333M12.5 15.8333V4.16667C12.5 3.72464 12.6756 3.30072 12.9882 2.98816C13.3007 2.67559 13.7246 2.5 14.1667 2.5H15.8333C16.2754 2.5 16.6993 2.67559 17.0118 2.98816C17.3244 3.30072 17.5 3.72464 17.5 4.16667V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H14.1667C13.7246 17.5 13.3007 17.3244 12.9882 17.0118C12.6756 16.6993 12.5 16.2754 12.5 15.8333Z"
                      stroke="#16A34A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-base font-semibold text-left text-slate-900">
                    Analytics avancés
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="text-sm text-left text-slate-600">
                    Dashboard temps réel, insights consommateurs
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-[592px] absolute left-0 top-[513px]">
            <Button variant="danger" icon={<CalendarIcon />} iconPosition="right">
              Planifier une démo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
