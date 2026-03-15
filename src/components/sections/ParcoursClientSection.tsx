export function ParcoursClientSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-20 bg-white">
      <div className="flex flex-col justify-start items-start self-stretch gap-16 px-4 py-20">
        <div className="flex flex-col justify-start items-start self-stretch gap-4">
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch w-[1248px] text-4xl font-bold text-center text-slate-900">
              Un parcours client simple et engageant
            </p>
          </div>
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch w-[1248px] text-lg text-center text-slate-600">
              De l'achat du produit à la récompense, en 5 étapes
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start self-stretch">
          <div className="flex justify-center items-start self-stretch gap-8">
            {/* Step 1 */}
            <div className="flex flex-col justify-start items-start self-stretch w-56 relative">
              <div className="self-stretch h-[148px] relative">
                <div className="flex flex-col justify-start items-start absolute left-[55.92px] top-16 pt-4">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-base font-semibold text-center text-slate-900">
                      Achat produit
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-start items-start absolute left-0 top-[104px] pt-1">
                  <div className="flex flex-col justify-start items-center relative pl-[10.1899995803833px] pr-[10.199999809265137px]">
                    <p className="text-sm text-center text-slate-600">
                      <span className="text-sm text-center text-slate-600">Le client achète votre produit</span>
                      <br />
                      <span className="text-sm text-center text-slate-600">en magasin</span>
                    </p>
                  </div>
                </div>
                <div className="flex justify-center items-center w-7 h-7 absolute left-[204px] top-[-8px] pt-[5.5px] pb-[6.5px] rounded-full bg-green-600">
                  <p className="text-xs font-bold text-center text-white">
                    1
                  </p>
                </div>
                <div
                  className="flex justify-center items-center w-16 h-16 absolute left-20 top-0 overflow-hidden p-0.5 rounded bg-white border-2 border-green-200"
                  style={{ boxShadow: "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)" }}
                >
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
                      d="M3 3H5L5.4 5M5.4 5H21L17 13H7M5.4 5L7 13M7 13L4.707 15.293C4.077 15.923 4.523 17 5.414 17H17M17 17C16.4696 17 15.9609 17.2107 15.5858 17.5858C15.2107 17.9609 15 18.4696 15 19C15 19.5304 15.2107 20.0391 15.5858 20.4142C15.9609 20.7893 16.4696 21 17 21C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19C19 18.4696 18.7893 17.9609 18.4142 17.5858C18.0391 17.2107 17.5304 17 17 17ZM9 19C9 19.5304 8.78929 20.0391 8.41421 20.4142C8.03914 20.7893 7.53043 21 7 21C6.46957 21 5.96086 20.7893 5.58579 20.4142C5.21071 20.0391 5 19.5304 5 19C5 18.4696 5.21071 17.9609 5.58579 17.5858C5.96086 17.2107 6.46957 17 7 17C7.53043 17 8.03914 17.2107 8.41421 17.5858C8.78929 17.9609 9 18.4696 9 19Z"
                      stroke="#16A34A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col justify-start items-start self-stretch w-56 relative">
              <div className="self-stretch h-[148px] relative">
                <div className="flex flex-col justify-start items-start absolute left-[54.75px] top-16 pt-4">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-base font-semibold text-center text-slate-900">
                      Scan QR Code
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-start items-start absolute left-0 top-[104px] pt-1">
                  <div className="flex flex-col justify-start items-center relative px-[40.529998779296875px]">
                    <p className="text-sm text-center text-slate-600">
                      <span className="text-sm text-center text-slate-600">Il scanne le code sur</span>
                      <br />
                      <span className="text-sm text-center text-slate-600">l'emballage</span>
                    </p>
                  </div>
                </div>
                <div className="flex justify-center items-center w-7 h-7 absolute left-[204px] top-[-8px] pt-[5.5px] pb-[6.5px] rounded-full bg-green-600">
                  <p className="text-xs font-bold text-center text-white">
                    2
                  </p>
                </div>
                <div
                  className="flex justify-center items-center w-16 h-16 absolute left-20 top-0 overflow-hidden p-0.5 rounded bg-white border-2 border-green-200"
                  style={{ boxShadow: "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)" }}
                >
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
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col justify-start items-start self-stretch w-56 relative">
              <div className="self-stretch h-[148px] relative">
                <div className="flex flex-col justify-start items-start absolute left-[44.55px] top-16 pt-4">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-base font-semibold text-center text-slate-900">
                      Déblocage carte
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-start items-start absolute left-0 top-[104px] pt-1">
                  <div className="flex flex-col justify-start items-center relative pl-[37.560001373291016px] pr-[37.58000183105469px]">
                    <p className="text-sm text-center text-slate-600">
                      <span className="text-sm text-center text-slate-600">Une carte digitale est</span>
                      <br />
                      <span className="text-sm text-center text-slate-600">débloquée</span>
                    </p>
                  </div>
                </div>
                <div className="flex justify-center items-center w-7 h-7 absolute left-[204px] top-[-8px] pt-[5.5px] pb-[6.5px] rounded-full bg-green-600">
                  <p className="text-xs font-bold text-center text-white">
                    3
                  </p>
                </div>
                <div
                  className="flex justify-center items-center w-16 h-16 absolute left-20 top-0 overflow-hidden p-0.5 rounded bg-white border-2 border-green-200"
                  style={{ boxShadow: "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)" }}
                >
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
              </div>
            </div>
            {/* Step 4 */}
            <div className="flex flex-col justify-start items-start self-stretch w-56 relative">
              <div className="self-stretch h-32 relative">
                <div className="flex flex-col justify-start items-start absolute left-[70.83px] top-16 pt-4">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-base font-semibold text-center text-slate-900">
                      Collection
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-start items-start absolute left-[26.94px] top-[104px] pt-1">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-sm text-center text-slate-600">
                      Il complète sa collection
                    </p>
                  </div>
                </div>
                <div className="flex justify-center items-center w-7 h-7 absolute left-[204px] top-[-8px] pt-[5.5px] pb-[6.5px] rounded-full bg-red-600">
                  <p className="text-xs font-bold text-center text-white">
                    4
                  </p>
                </div>
                <div
                  className="flex justify-center items-center w-16 h-16 absolute left-20 top-0 overflow-hidden p-0.5 rounded bg-white border-2 border-red-200"
                  style={{ boxShadow: "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)" }}
                >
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
                      d="M11 4C11 3.46957 11.2107 2.96086 11.5858 2.58579C11.9609 2.21071 12.4696 2 13 2C13.5304 2 14.0391 2.21071 14.4142 2.58579C14.7893 2.96086 15 3.46957 15 4V5C15 5.26522 15.1054 5.51957 15.2929 5.70711C15.4804 5.89464 15.7348 6 16 6H19C19.2652 6 19.5196 6.10536 19.7071 6.29289C19.8946 6.48043 20 6.73478 20 7V10C20 10.2652 19.8946 10.5196 19.7071 10.7071C19.5196 10.8946 19.2652 11 19 11H18C17.4696 11 16.9609 11.2107 16.5858 11.5858C16.2107 11.9609 16 12.4696 16 13C16 13.5304 16.2107 14.0391 16.5858 14.4142C16.9609 14.7893 17.4696 15 18 15H19C19.2652 15 19.5196 15.1054 19.7071 15.2929C19.8946 15.4804 20 15.7348 20 16V19C20 19.2652 19.8946 19.5196 19.7071 19.7071C19.5196 19.8946 19.2652 20 19 20H16C15.7348 20 15.4804 19.8946 15.2929 19.7071C15.1054 19.5196 15 19.2652 15 19V18C15 17.4696 14.7893 16.9609 14.4142 16.5858C14.0391 16.2107 13.5304 16 13 16C12.4696 16 11.9609 16.2107 11.5858 16.5858C11.2107 16.9609 11 17.4696 11 18V19C11 19.2652 10.8946 19.5196 10.7071 19.7071C10.5196 19.8946 10.2652 20 10 20H7C6.73478 20 6.48043 19.8946 6.29289 19.7071C6.10536 19.5196 6 19.2652 6 19V16C6 15.7348 5.89464 15.4804 5.70711 15.2929C5.51957 15.1054 5.26522 15 5 15H4C3.46957 15 2.96086 14.7893 2.58579 14.4142C2.21071 14.0391 2 13.5304 2 13C2 12.4696 2.21071 11.9609 2.58579 11.5858C2.96086 11.2107 3.46957 11 4 11H5C5.26522 11 5.51957 10.8946 5.70711 10.7071C5.89464 10.5196 6 10.2652 6 10V7C6 6.73478 6.10536 6.48043 6.29289 6.29289C6.48043 6.10536 6.73478 6 7 6H10C10.2652 6 10.5196 5.89464 10.7071 5.70711C10.8946 5.51957 11 5.26522 11 5V4Z"
                      stroke="#DC2626"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
            {/* Step 5 */}
            <div className="flex flex-col justify-start items-start self-stretch w-56 relative">
              <div className="self-stretch h-32 relative">
                <div className="flex flex-col justify-start items-start absolute left-[54.31px] top-16 pt-4">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-base font-semibold text-center text-slate-900">
                      Récompenses
                    </p>
                  </div>
                </div>
                <div className="flex flex-col justify-start items-start absolute left-[40.64px] top-[104px] pt-1">
                  <div className="flex flex-col justify-start items-center relative">
                    <p className="text-sm text-center text-slate-600">
                      Participe aux tirages
                    </p>
                  </div>
                </div>
                <div className="flex justify-center items-center w-7 h-7 absolute left-[204px] top-[-8px] pt-[5.5px] pb-[6.5px] rounded-full bg-red-600">
                  <p className="text-xs font-bold text-center text-white">
                    5
                  </p>
                </div>
                <div
                  className="flex justify-center items-center w-16 h-16 absolute left-20 top-0 overflow-hidden p-0.5 rounded bg-white border-2 border-red-200"
                  style={{ boxShadow: "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)" }}
                >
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
                      d="M12 8V21M12 8V6C12 5.60444 12.1173 5.21776 12.3371 4.88886C12.5568 4.55996 12.8692 4.30362 13.2346 4.15224C13.6001 4.00087 14.0022 3.96126 14.3902 4.03843C14.7781 4.1156 15.1345 4.30608 15.4142 4.58579C15.6939 4.86549 15.8844 5.22186 15.9616 5.60982C16.0387 5.99778 15.9991 6.39992 15.8478 6.76537C15.6964 7.13082 15.44 7.44318 15.1111 7.66294C14.7822 7.8827 14.3956 8 14 8H12ZM12 8V5.5C12 5.00555 11.8534 4.5222 11.5787 4.11108C11.304 3.69995 10.9135 3.37952 10.4567 3.1903C9.99989 3.00108 9.49723 2.95157 9.01227 3.04804C8.52732 3.1445 8.08186 3.3826 7.73223 3.73223C7.3826 4.08187 7.1445 4.52732 7.04804 5.01228C6.95157 5.49723 7.00108 5.99989 7.1903 6.45671C7.37952 6.91352 7.69995 7.30397 8.11107 7.57867C8.5222 7.85338 9.00555 8 9.5 8H12ZM5 12H19M5 12C4.46957 12 3.96086 11.7893 3.58579 11.4142C3.21071 11.0391 3 10.5304 3 10C3 9.46957 3.21071 8.96086 3.58579 8.58579C3.96086 8.21072 4.46957 8 5 8H19C19.5304 8 20.0391 8.21072 20.4142 8.58579C20.7893 8.96086 21 9.46957 21 10C21 10.5304 20.7893 11.0391 20.4142 11.4142C20.0391 11.7893 19.5304 12 19 12M5 12V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V12"
                      stroke="#DC2626"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
