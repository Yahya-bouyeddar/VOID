import { Button } from "../ui/Button";

export function PricingSection() {
  return (
    <>
      {/* Features row */}
      <div className="flex flex-col justify-start items-start self-stretch px-24 pt-[49px] pb-12 bg-white border-t border-r-0 border-b-0 border-l-0 border-gray-200">
        <div className="flex justify-center items-start self-stretch relative gap-6 min-h-[110px]">
          <div className="self-stretch w-[230.39px] relative min-h-[110px]">
            <div className="flex justify-center items-center w-12 h-12 absolute left-[91.19px] top-0 rounded bg-green-50">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M17 20H22V18C22 17.3765 21.8057 16.7686 21.4441 16.2606C21.0826 15.7527 20.5718 15.37 19.9827 15.1658C19.3937 14.9615 18.7556 14.9459 18.1573 15.121C17.5589 15.2962 17.03 15.6534 16.644 16.143M17 20H7M17 20V18C17 17.344 16.874 16.717 16.644 16.143M16.644 16.143C16.2726 15.215 15.6318 14.4195 14.804 13.8591C13.9762 13.2988 12.9996 12.9993 12 12.9993C11.0004 12.9993 10.0238 13.2988 9.196 13.8591C8.36825 14.4195 7.72736 15.215 7.356 16.143M7 20H2V18C2.00005 17.3765 2.19434 16.7686 2.55586 16.2606C2.91739 15.7527 3.42819 15.37 4.01725 15.1658C4.60632 14.9615 5.24438 14.9459 5.84274 15.121C6.4411 15.2962 6.97003 15.6534 7.356 16.143M7 20V18C7 17.344 7.126 16.717 7.356 16.143M15 7C15 7.79565 14.6839 8.55871 14.1213 9.12132C13.5587 9.68393 12.7956 10 12 10C11.2044 10 10.4413 9.68393 9.87868 9.12132C9.31607 8.55871 9 7.79565 9 7C9 6.20435 9.31607 5.44129 9.87868 4.87868C10.4413 4.31607 11.2044 4 12 4C12.7956 4 13.5587 4.31607 14.1213 4.87868C14.6839 5.44129 15 6.20435 15 7ZM21 10C21 10.5304 20.7893 11.0391 20.4142 11.4142C20.0391 11.7893 19.5304 12 19 12C18.4696 12 17.9609 11.7893 17.5858 11.4142C17.2107 11.0391 17 10.5304 17 10C17 9.46957 17.2107 8.96086 17.5858 8.58579C17.9609 8.21071 18.4696 8 19 8C19.5304 8 20.0391 8.21071 20.4142 8.58579C20.7893 8.96086 21 9.46957 21 10ZM7 10C7 10.5304 6.78929 11.0391 6.41421 11.4142C6.03914 11.7893 5.53043 12 5 12C4.46957 12 3.96086 11.7893 3.58579 11.4142C3.21071 11.0391 3 10.5304 3 10C3 9.46957 3.21071 8.96086 3.58579 8.58579C3.96086 8.21071 4.46957 8 5 8C5.53043 8 6.03914 8.21071 6.41421 8.58579C6.78929 8.96086 7 9.46957 7 10Z"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[60px]">
              <p className="text-base font-semibold text-center text-slate-900">
                Utilisateurs
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[88px]">
              <p className="text-xs text-center text-slate-600">
                De 1K à illimité
              </p>
            </div>
          </div>
          <div className="self-stretch w-[230.41px] relative min-h-[110px]">
            <div className="flex justify-center items-center w-12 h-12 absolute left-[91.2px] top-0 rounded bg-green-50">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M12 4V5M18 16H20M14 16H12V20M12 9V12M12 12H12.01M12 12H16.01M16 20H20M4 12H8M20 12H20.01M5 8H7C7.26522 8 7.51957 7.89464 7.70711 7.70711C7.89464 7.51957 8 7.26522 8 7V5C8 4.73478 7.89464 4.48043 7.70711 4.29289C7.51957 4.10536 7.26522 4 7 4H5C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V7C4 7.26522 4.10536 7.51957 4.29289 7.70711C4.48043 7.89464 4.73478 8 5 8ZM17 8H19C19.2652 8 19.5196 7.89464 19.7071 7.70711C19.8946 7.51957 20 7.26522 20 7V5C20 4.73478 19.8946 4.48043 19.7071 4.29289C19.5196 4.10536 19.2652 4 19 4H17C16.7348 4 16.4804 4.10536 16.2929 4.29289C16.1054 4.48043 16 4.73478 16 5V7C16 7.26522 16.1054 7.51957 16.2929 7.70711C16.4804 7.89464 16.7348 8 17 8ZM5 20H7C7.26522 20 7.51957 19.8946 7.70711 19.7071C7.89464 19.5196 8 19.2652 8 19V17C8 16.7348 7.89464 16.4804 7.70711 16.2929C7.51957 16.1054 7.26522 16 7 16H5C4.73478 16 4.48043 16.1054 4.29289 16.2929C4.10536 16.4804 4 16.7348 4 17V19C4 19.2652 4.10536 19.5196 4.29289 19.7071C4.48043 19.8946 4.73478 20 5 20Z"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.41px] absolute left-0 top-[60px]">
              <p className="text-base font-semibold text-center text-slate-900">
                QR Codes
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.41px] absolute left-0 top-[88px]">
              <p className="text-xs text-center text-slate-600">
                Volume adapté
              </p>
            </div>
          </div>
          <div className="self-stretch w-[230.39px] relative min-h-[110px]">
            <div className="flex justify-center items-center w-12 h-12 absolute left-[91.18px] top-0 rounded bg-green-50">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M3.055 11H5C5.53043 11 6.03914 11.2107 6.41421 11.5858C6.78929 11.9609 7 12.4696 7 13V14C7 14.5304 7.21071 15.0391 7.58579 15.4142C7.96086 15.7893 8.46957 16 9 16C9.53043 16 10.0391 16.2107 10.4142 16.5858C10.7893 16.9609 11 17.4696 11 18V20.945M8 3.935V5.5C8 6.16304 8.26339 6.79893 8.73223 7.26777C9.20107 7.73661 9.83696 8 10.5 8H11C11.5304 8 12.0391 8.21071 12.4142 8.58579C12.7893 8.96086 13 9.46957 13 10C13 10.5304 13.2107 11.0391 13.5858 11.4142C13.9609 11.7893 14.4696 12 15 12C15.5304 12 16.0391 11.7893 16.4142 11.4142C16.7893 11.0391 17 10.5304 17 10C17 9.46957 17.2107 8.96086 17.5858 8.58579C17.9609 8.21071 18.4696 8 19 8H20.064M15 20.488V18C15 17.4696 15.2107 16.9609 15.5858 16.5858C15.9609 16.2107 16.4696 16 17 16H20.064M21 12C21 13.1819 20.7672 14.3522 20.3149 15.4442C19.8626 16.5361 19.1997 17.5282 18.364 18.364C17.5282 19.1997 16.5361 19.8626 15.4442 20.3149C14.3522 20.7672 13.1819 21 12 21C10.8181 21 9.64778 20.7672 8.55585 20.3149C7.46392 19.8626 6.47177 19.1997 5.63604 18.364C4.80031 17.5282 4.13738 16.5361 3.68508 15.4442C3.23279 14.3522 3 13.1819 3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12Z"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[60px]">
              <p className="text-base font-semibold text-center text-slate-900">
                Couverture
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[88px]">
              <p className="text-xs text-center text-slate-600">
                Local à mondial
              </p>
            </div>
          </div>
          <div className="self-stretch w-[230.41px] relative min-h-[110px]">
            <div className="flex justify-center items-center w-12 h-12 absolute left-[91.2px] top-0 rounded bg-green-50">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M19 11H5M19 11C19.5304 11 20.0391 11.2107 20.4142 11.5858C20.7893 11.9609 21 12.4696 21 13V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V13C3 12.4696 3.21071 11.9609 3.58579 11.5858C3.96086 11.2107 4.46957 11 5 11M19 11V9C19 8.46957 18.7893 7.96086 18.4142 7.58579C18.0391 7.21071 17.5304 7 17 7M5 11V9C5 8.46957 5.21071 7.96086 5.58579 7.58579C5.96086 7.21071 6.46957 7 7 7M17 7V5C17 4.46957 16.7893 3.96086 16.4142 3.58579C16.0391 3.21071 15.5304 3 15 3H9C8.46957 3 7.96086 3.21071 7.58579 3.58579C7.21071 3.96086 7 4.46957 7 5V7M17 7H7"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.41px] absolute left-0 top-[60px]">
              <p className="text-base font-semibold text-center text-slate-900">
                Albums
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.41px] absolute left-0 top-[88px]">
              <p className="text-xs text-center text-slate-600">
                Standard ou custom
              </p>
            </div>
          </div>
          <div className="self-stretch w-[230.39px] relative min-h-[110px]">
            <div className="flex justify-center items-center w-12 h-12 absolute left-[91.19px] top-0 rounded bg-green-50">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 15C3 16.0608 3.42143 17.0783 4.17157 17.8284C4.92172 18.5785 5.93913 19 7 19H16C16.6608 19 17.3151 18.869 17.925 18.6146C18.5348 18.3602 19.0882 17.9874 19.5532 17.5178C20.0181 17.0482 20.3853 16.4911 20.6336 15.8787C20.8819 15.2663 21.0064 14.6108 20.9997 13.95C20.9931 13.2892 20.8556 12.6363 20.5951 12.029C20.3346 11.4217 19.9563 10.872 19.4821 10.4118C19.0079 9.9516 18.4471 9.58996 17.8323 9.3478C17.2174 9.10564 16.5607 8.98776 15.9 9.00098C15.7734 8.34802 15.5178 7.72687 15.1483 7.17388C14.7787 6.62088 14.3026 6.14714 13.7477 5.78038C13.1928 5.41362 12.5704 5.1612 11.9168 5.03789C11.2632 4.91458 10.5916 4.92285 9.94127 5.06223C9.29092 5.20161 8.6749 5.4693 8.12924 5.84962C7.58359 6.22995 7.11927 6.71527 6.76345 7.27721C6.40763 7.83914 6.16745 8.4664 6.05696 9.12228C5.94648 9.77816 5.96791 10.4495 6.12 11.097C5.23422 11.2969 4.44281 11.7922 3.87581 12.5015C3.30881 13.2108 2.99995 14.0919 3 15Z"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[60px]">
              <p className="text-base font-semibold text-center text-slate-900">
                Infrastructure
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[230.39px] absolute left-0 top-[88px]">
              <p className="text-xs text-center text-slate-600">
                Cloud ou On-Premise
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="flex flex-col justify-start items-start self-stretch px-20 bg-gradient-to-b from-white to-slate-50">
        <div className="flex flex-col justify-start items-start self-stretch gap-12 px-4 py-20">
          <div className="flex flex-col justify-start items-start self-stretch gap-4">
            <div className="flex flex-col justify-start items-center self-stretch relative">
              <p className="self-stretch w-[1248px] text-4xl font-bold text-center text-slate-900">
                Des formules adaptées à votre échelle
              </p>
            </div>
            <div className="flex flex-col justify-start items-center self-stretch relative">
              <p className="self-stretch w-[1248px] text-lg text-center text-slate-600">
                Choisissez la solution qui correspond à vos besoins et votre ambition
              </p>
            </div>
          </div>
          <div className="flex justify-center items-start self-stretch relative gap-8">
            {/* Starter card */}
            <div className="flex flex-col justify-start items-start self-stretch w-[394.66px] gap-4 p-[33px] rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 relative py-3 rounded bg-green-50">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 relative"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M13 10V3L4 14H11V21L20 10H13Z"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-xl font-semibold text-left text-slate-900">
                    Starter
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-sm font-medium text-left text-green-600">
                    Campagne locale
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative pb-2">
                <p className="self-stretch w-[328.66px] text-base text-left text-slate-600">
                  Idéal pour tester sur un marché
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch py-[17px] border border-slate-100">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-sm text-left text-slate-500">
                    Tarification sur mesure selon vos volumes
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch gap-3 pt-2 pb-4">
                {[
                  "Jusqu'à 1 000 utilisateurs",
                  "Jusqu'à 10K QR codes",
                  "1 pays / région",
                  "Album standard (équipe nationale)",
                  "Hébergement Cloud sécurisé",
                  "Backoffice simplifié",
                  "Support par email",
                  "1 marque",
                ].map((text) => (
                  <div key={text} className="flex justify-start items-start self-stretch relative gap-2">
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
                        d="M4.16667 10.8335L7.50001 14.1668L15.8333 5.8335"
                        stroke="#16A34A"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-sm text-left text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="self-stretch px-[17px] py-[11px]">
                Demander un devis
              </Button>
            </div>

            {/* Scale card */}
            <div
              className="flex flex-col justify-start items-start self-stretch w-[394.67px] overflow-hidden gap-4 p-[33px] rounded bg-white border border-red-200"
              style={{ boxShadow: "0px 20px 25px -5px rgba(0,0,0,0.1), 0px 8px 10px -6px rgba(0,0,0,0.1)" }}
            >
              <div className="flex justify-center items-center w-12 relative py-3 rounded">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 relative"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M13 7H21M21 7V15M21 7L13 15L9 11L3 17"
                    stroke="#DC2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.67px] text-xl font-semibold text-left text-slate-900">
                    Scale
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.67px] text-sm font-medium text-left text-green-600">
                    Expansion nationale
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative pb-2">
                <p className="self-stretch w-[328.67px] text-base text-left text-slate-600">
                  Pour des campagnes d&#39;envergure
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch py-[17px] border border-slate-100">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.67px] text-sm text-left text-slate-500">
                    Tarification sur mesure selon vos volumes
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch gap-3 pt-2 pb-4">
                {[
                  "Jusqu'à 50 000 utilisateurs",
                  "QR codes illimités",
                  "Multi-pays (jusqu'à 5)",
                  "Album complet (toutes les équipes)",
                  "Cloud ou On-Premise",
                  "Backoffice avancé avec analytics",
                  "Support prioritaire 24/7",
                  "Jusqu'à 3 marques",
                  "API REST disponible",
                ].map((text) => (
                  <div key={text} className="flex justify-start items-start self-stretch relative gap-2">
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
                        d="M4.16667 10.8335L7.50001 14.1668L15.8333 5.8335"
                        stroke="#DC2626"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-sm text-left text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <Button variant="danger" className="self-stretch">
                Planifier une démo
              </Button>
            </div>

            {/* Enterprise card */}
            <div className="flex flex-col justify-start items-start self-stretch w-[394.66px] gap-4 p-[33px] rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 relative py-3 rounded bg-green-50">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 relative"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3.055 11H5C5.53043 11 6.03914 11.2107 6.41421 11.5858C6.78929 11.9609 7 12.4696 7 13V14C7 14.5304 7.21071 15.0391 7.58579 15.4142C7.96086 15.7893 8.46957 16 9 16C9.53043 16 10.0391 16.2107 10.4142 16.5858C10.7893 16.9609 11 17.4696 11 18V20.945M8 3.935V5.5C8 6.16304 8.26339 6.79893 8.73223 7.26777C9.20107 7.73661 9.83696 8 10.5 8H11C11.5304 8 12.0391 8.21071 12.4142 8.58579C12.7893 8.96086 13 9.46957 13 10C13 10.5304 13.2107 11.0391 13.5858 11.4142C13.9609 11.7893 14.4696 12 15 12C15.5304 12 16.0391 11.7893 16.4142 11.4142C16.7893 11.0391 17 10.5304 17 10C17 9.46957 17.2107 8.96086 17.5858 8.58579C17.9609 8.21071 18.4696 8 19 8H20.064M15 20.488V18C15 17.4696 15.2107 16.9609 15.5858 16.5858C15.9609 16.2107 16.4696 16 17 16H20.064M21 12C21 13.1819 20.7672 14.3522 20.3149 15.4442C19.8626 16.5361 19.1997 17.5282 18.364 18.364C17.5282 19.1997 16.5361 19.8626 15.4442 20.3149C14.3522 20.7672 13.1819 21 12 21C10.8181 21 9.64778 20.7672 8.55585 20.3149C7.46392 19.8626 6.47177 19.1997 5.63604 18.364C4.80031 17.5282 4.13738 16.5361 3.68508 15.4442C3.23279 14.3522 3 13.1819 3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12Z"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-xl font-semibold text-left text-slate-900">
                    Enterprise
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-sm font-medium text-left text-green-600">
                    Solution globale
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch relative pb-2">
                <p className="self-stretch w-[328.66px] text-base text-left text-slate-600">
                  Pour les groupes internationaux
                </p>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch py-[17px] border border-slate-100">
                <div className="flex flex-col justify-start items-start self-stretch relative">
                  <p className="self-stretch w-[328.66px] text-sm text-left text-slate-500">
                    Tarification sur mesure selon vos volumes
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch gap-3 pt-2 pb-4">
                {[
                  "Utilisateurs illimités",
                  "QR codes illimités",
                  "Déploiement mondial",
                  "Albums personnalisés par région",
                  "Infrastructure dédiée (On-Premise)",
                  "Multi-marques illimité",
                  "Développements sur-mesure",
                  "Account manager dédié",
                  "SLA garanti 99.9%",
                  "Formation et onboarding complet",
                ].map((text) => (
                  <div key={text} className="flex justify-start items-start self-stretch relative gap-2">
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
                        d="M4.16667 10.8335L7.50001 14.1668L15.8333 5.8335"
                        stroke="#16A34A"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-sm text-left text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="self-stretch px-[17px] py-[11px]">
                Contactez-nous
              </Button>
            </div>

            {/* POPULAIRE badge */}
            <div
              className="flex flex-col justify-start items-start w-[106.55px] absolute left-[581px] top-[-15.73px] overflow-hidden px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-[#b01219]"
              style={{ boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)" }}
            >
              <p className="text-sm font-semibold text-left text-white">
                POPULAIRE
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
