import { Button } from "../ui/Button";

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" preserveAspectRatio="none">
    <path d="M6 3.33331L10.6667 7.99998L6 12.6666" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LightbulbIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" preserveAspectRatio="none">
    <path d="M8.0525 14.1667H11.9467M10 2.5V3.33333M15.3033 4.69667L14.7142 5.28583M17.5 10H16.6667M3.33333 10H2.5M5.28583 5.28583L4.69667 4.69667M7.05333 12.9467C6.47072 12.3639 6.074 11.6215 5.91331 10.8132C5.75263 10.005 5.83521 9.1673 6.15061 8.40601C6.466 7.64471 7.00006 6.99403 7.68524 6.53624C8.37042 6.07845 9.17596 5.83411 10 5.83411C10.824 5.83411 11.6296 6.07845 12.3148 6.53624C12.9999 6.99403 13.534 7.64471 13.8494 8.40601C14.1648 9.1673 14.2474 10.005 14.0867 10.8132C13.926 11.6215 13.5293 12.3639 12.9467 12.9467L12.49 13.4025C12.2289 13.6636 12.0218 13.9736 11.8806 14.3148C11.7393 14.6559 11.6666 15.0216 11.6667 15.3908V15.8333C11.6667 16.2754 11.4911 16.6993 11.1785 17.0118C10.866 17.3244 10.442 17.5 10 17.5C9.55797 17.5 9.13405 17.3244 8.82149 17.0118C8.50893 16.6993 8.33333 16.2754 8.33333 15.8333V15.3908C8.33333 14.645 8.03667 13.9292 7.51 13.4025L7.05333 12.9467Z" stroke="#334155" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function HeroSection() {
  return (
    <div className="flex justify-center items-center self-stretch relative overflow-hidden bg-white">
      <div className="w-[1440px] h-[1053px] absolute left-0 top-0">
        <div
          className="w-[1440px] h-[1053px] absolute left-[-1px] top-[-1px] opacity-50"
          style={{ background: 'linear-gradient(151.87deg, #f0fdf4 -4.6%, #fff 50%, #fef2f2 104.6%)' }}
        />
        <div
          className="w-[1440px] h-[1053px] absolute left-[-1px] top-[-1px]"
          style={{ background: 'linear-gradient(to right, rgba(226,232,240,0.3) 1.56%, rgba(226,232,240,0) 1.56%)' }}
        />
        <div
          className="w-[1440px] h-[1053px] absolute left-[-1px] top-[-1px]"
          style={{ background: 'linear-gradient(to bottom, rgba(226,232,240,0.3) 1.56%, rgba(226,232,240,0) 1.56%)' }}
        />
      </div>
      <div className="flex flex-col justify-start items-start px-4 pt-[9rem] pb-32">
        <div className="flex justify-start items-center gap-8">
          <div className="flex flex-col justify-start items-start relative gap-8">
            <div className="self-stretch h-72 relative">
              <p className="w-[540.1px] h-36 absolute left-0 top-[-0.5px] text-7xl font-bold text-left text-slate-900">
                <span className="text-7xl font-bold text-left text-slate-900">Transformez</span>
                <br />
                <span className="text-7xl font-bold text-left text-slate-900">chaque</span>
              </p>
              <div className="flex justify-start items-start w-[274.33px] absolute left-[271.95px] top-[57px] py-[14.5px]">
                <svg
                  width="275"
                  height="17"
                  viewBox="0 0 275 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0 w-[274.33px] h-[16.45px] absolute left-0 top-[92.55px]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2.797 13.711C68.6099 2.74217 205.72 2.74217 271.533 13.711"
                    stroke="url(#paint0_linear_1_669)"
                    strokeWidth="4.11331"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_1_669"
                      x1="2.797"
                      y1="5.48438"
                      x2="26876.4"
                      y2="5.48438"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#0B6B3A" />
                      <stop offset="1" stopColor="#16A34A" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="text-7xl font-bold text-left">produit</p>
              </div>
              <p className="w-[720.76px] h-36 absolute left-0 top-[143.5px] text-7xl font-bold text-left text-slate-900">
                <span className="text-7xl font-bold text-left text-slate-900">en expérience de</span>
                <br />
                <span className="text-7xl font-bold text-left text-slate-900">jeu</span>
              </p>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch relative">
              <p className="text-2xl text-left">
                <span className="text-2xl text-left text-slate-600">
                  YouCanWin connecte vos marques aux fans de
                </span>
                <br />
                <span className="text-2xl text-left text-slate-600">
                  football à travers des mécaniques de
                </span>
                <br />
                <span className="text-2xl text-left text-slate-600">gamification innovantes.</span>
                <span className="text-2xl font-semibold text-left text-slate-900">
                  {' '}Codes QR, cartes
                </span>
                <br />
                <span className="text-2xl font-semibold text-left text-slate-900">
                  digitales, défis et récompenses.
                </span>
              </p>
            </div>
            <div className="flex justify-center items-start self-stretch gap-8 pt-2">
              <div className="flex flex-col justify-start items-start self-stretch w-[181.33px] gap-1">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-4xl font-bold text-left text-[#0b6b3a]">500K+</p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-sm font-medium text-left text-slate-600">
                    Interactions/mois
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch w-[181.33px] gap-1">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-4xl font-bold text-left text-[#b01219]">50+</p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-sm font-medium text-left text-slate-600">
                    Marques actives
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch w-[181.33px] gap-1">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-4xl font-bold text-left text-[#0b6b3a]">x3.5</p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[181.33px] text-sm font-medium text-left text-slate-600">
                    ROI moyen
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-start items-start self-stretch gap-4 py-4">
              <Button variant="primary" size="lg" icon={<ChevronRightIcon />} iconPosition="right">
                Voir la démo
              </Button>
              <Button variant="secondary" size="lg" icon={<LightbulbIcon />} iconPosition="left">
                Comment ça marche
              </Button>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch gap-4 pt-[33px] border-t border-slate-200">
              <div className="flex flex-col justify-start items-start self-stretch relative">
                <p className="self-stretch text-xs font-medium text-left uppercase text-slate-500">
                  Ils nous font confiance
                </p>
              </div>
              <div className="flex justify-start items-center self-stretch gap-8">
                <p className="text-sm font-medium text-left text-slate-400">Maroc Telecom</p>
                <p className="text-sm font-medium text-left text-slate-400">Inwi</p>
                <p className="text-sm font-medium text-left text-slate-400">Orange</p>
                <p className="text-sm font-medium text-left text-slate-400">Carrefour</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start pl-8">
            <div className="flex flex-col justify-start items-center relative px-16">
              <div className="flex flex-col justify-start items-start relative">
                <div
                  className="flex flex-col justify-start items-start overflow-hidden p-2 rounded-2xl bg-slate-900 border-8 border-slate-900"
                  style={{ boxShadow: '0px 25px 50px -12px rgba(0,0,0,0.25)' }}
                >
                  <div className="flex flex-col justify-start items-center relative overflow-hidden gap-4 pb-[231.13px] rounded-xl bg-white">
                    <div className="flex flex-col justify-start items-start self-stretch gap-2 px-6 py-8 bg-gradient-to-b from-green-600 to-[#0b6b3a]">
                      <div className="flex flex-col justify-start items-start self-stretch relative opacity-90">
                        <p className="self-stretch text-xs font-medium text-left uppercase text-white">
                          Album Digital 2025
                        </p>
                      </div>
                      <div className="flex flex-col justify-start items-start self-stretch relative">
                        <p className="self-stretch text-2xl font-bold text-left text-white">Ma Collection</p>
                      </div>
                      <div className="flex justify-start items-center self-stretch gap-4 pt-2">
                        <div className="flex flex-col justify-start items-start">
                          <div className="flex flex-col justify-start items-center self-stretch relative">
                            <p className="text-2xl font-bold text-center text-white">127</p>
                          </div>
                          <div className="flex flex-col justify-start items-center self-stretch relative opacity-75">
                            <p className="text-xs text-center text-white">Cartes</p>
                          </div>
                        </div>
                        <div className="flex flex-col justify-start items-start">
                          <div className="flex flex-col justify-start items-center self-stretch relative">
                            <p className="text-2xl font-bold text-center text-white">76%</p>
                          </div>
                          <div className="flex flex-col justify-start items-center self-stretch relative opacity-75">
                            <p className="text-xs text-center text-white">Complet</p>
                          </div>
                        </div>
                        <div className="flex flex-col justify-start items-start">
                          <div className="flex flex-col justify-start items-center self-stretch relative">
                            <p className="text-2xl font-bold text-center text-white">#12</p>
                          </div>
                          <div className="flex flex-col justify-start items-center self-stretch relative opacity-75">
                            <p className="text-xs text-center text-white">Rang</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-[400px] h-[349.31px] relative">
                      <div
                        className="w-32 h-[170.66px] absolute left-[-1px] top-[-1px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                      <div
                        className="w-32 h-[170.66px] absolute left-[135px] top-[-1px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                      <div
                        className="w-32 h-[170.66px] absolute left-[271px] top-[-1px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                      <div
                        className="w-32 h-[170.66px] absolute left-[-1px] top-[177.66px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                      <div
                        className="w-32 h-[170.66px] absolute left-[135px] top-[177.66px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                      <div
                        className="w-32 h-[170.66px] absolute left-[271px] top-[177.66px] rounded"
                        style={{ background: 'linear-gradient(119.36deg, #f1f5f9 -3.92%, #e2e8f0 103.92%)' }}
                      />
                    </div>
                  </div>
                </div>
                {/* Bottom tab bar */}
                <div className="flex flex-col justify-start items-start absolute left-0 top-[732.44px] px-6 pt-[13px] pb-3 bg-white border-t border-gray-200">
                  <div className="flex justify-start items-start gap-[58.8px] px-[29.41px]">
                    <div className="flex flex-col justify-start items-center self-stretch relative gap-1">
                      <div className="w-5 h-5 rounded bg-slate-300" />
                      <p className="text-[10px] text-center text-slate-600">Collection</p>
                    </div>
                    <div className="flex flex-col justify-start items-center self-stretch relative gap-1">
                      <div className="w-5 h-5 rounded bg-slate-300" />
                      <p className="text-[10px] text-center text-slate-600">Scanner</p>
                    </div>
                    <div className="flex flex-col justify-start items-center self-stretch relative gap-1">
                      <div className="w-5 h-5 rounded bg-slate-300" />
                      <p className="text-[10px] text-center text-slate-600">Échanges</p>
                    </div>
                    <div className="flex flex-col justify-start items-center self-stretch relative gap-1">
                      <div className="w-5 h-5 rounded bg-slate-300" />
                      <p className="text-[10px] text-center text-slate-600">Profil</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating QR card */}
              <div
                className="flex flex-col justify-start items-start absolute left-[382.73px] top-[-16px] overflow-hidden p-[17px] rounded-md bg-white border border-slate-100"
                style={{ boxShadow: '0px 20px 25px -5px rgba(0,0,0,0.1), 0px 8px 10px -6px rgba(0,0,0,0.1)' }}
              >
                <div className="flex justify-start items-center gap-3">
                  <div className="flex justify-center items-center w-10 h-10 relative rounded bg-green-100">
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
                        d="M10 3.33333V4.16666M15 13.3333H16.6667M11.6667 13.3333H10V16.6667M10 7.49999V9.99999M10 9.99999H10.0084M10 9.99999H13.3417M13.3334 16.6667H16.6667M3.33337 9.99999H6.66671M16.6667 9.99999H16.675M4.16671 6.66666H5.83337C6.05439 6.66666 6.26635 6.57886 6.42263 6.42258C6.57891 6.2663 6.66671 6.05434 6.66671 5.83333V4.16666C6.66671 3.94565 6.57891 3.73369 6.42263 3.57741C6.26635 3.42113 6.05439 3.33333 5.83337 3.33333H4.16671C3.94569 3.33333 3.73373 3.42113 3.57745 3.57741C3.42117 3.73369 3.33337 3.94565 3.33337 4.16666V5.83333C3.33337 6.05434 3.42117 6.2663 3.57745 6.42258C3.73373 6.57886 3.94569 6.66666 4.16671 6.66666ZM14.1667 6.66666H15.8334C16.0544 6.66666 16.2663 6.57886 16.4226 6.42258C16.5789 6.2663 16.6667 6.05434 16.6667 5.83333V4.16666C16.6667 3.94565 16.5789 3.73369 16.4226 3.57741C16.2663 3.42113 16.0544 3.33333 15.8334 3.33333H14.1667C13.9457 3.33333 13.7337 3.42113 13.5775 3.57741C13.4212 3.73369 13.3334 3.94565 13.3334 4.16666V5.83333C13.3334 6.05434 13.4212 6.2663 13.5775 6.42258C13.7337 6.57886 13.9457 6.66666 14.1667 6.66666ZM4.16671 16.6667H5.83337C6.05439 16.6667 6.26635 16.5789 6.42263 16.4226C6.57891 16.2663 6.66671 16.0543 6.66671 15.8333V14.1667C6.66671 13.9456 6.57891 13.7337 6.42263 13.5774C6.26635 13.4211 6.05439 13.3333 5.83337 13.3333H4.16671C3.94569 13.3333 3.73373 13.4211 3.57745 13.5774C3.42117 13.7337 3.33337 13.9456 3.33337 14.1667V15.8333C3.33337 16.0543 3.42117 16.2663 3.57745 16.4226C3.73373 16.5789 3.94569 16.6667 4.16671 16.6667Z"
                        stroke="#16A34A"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col justify-start items-start">
                    <p className="text-sm font-semibold text-left text-slate-900">Scan QR Code</p>
                    <p className="text-xs text-left text-slate-500">Débloquer une carte</p>
                  </div>
                </div>
              </div>
              {/* Floating reward card */}
              <div
                className="flex flex-col justify-start items-start absolute left-[-16px] top-[738.44px] overflow-hidden p-[17px] rounded-md bg-white border border-slate-100"
                style={{ boxShadow: '0px 20px 25px -5px rgba(0,0,0,0.1), 0px 8px 10px -6px rgba(0,0,0,0.1)' }}
              >
                <div className="flex justify-start items-center gap-3">
                  <div className="flex justify-center items-center w-10 h-10 relative rounded-md bg-red-100">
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
                        stroke="#DC2626"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col justify-start items-start">
                    <p className="text-sm font-semibold text-left text-slate-900">Récompense</p>
                    <p className="text-xs text-left text-slate-500">Tirage hebdomadaire</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
