import { Button } from "../ui/Button";

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" preserveAspectRatio="none">
    <path d="M6 3.33325L10.6667 7.99992L6 12.6666" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function InterfaceUniqueSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-20 bg-gradient-to-b from-white to-neutral-100 border border-black/10">
      <div className="flex flex-col justify-start items-start self-stretch relative gap-12 px-4 py-20">
        <div className="flex flex-col justify-start items-center self-stretch gap-4">
          <div className="flex justify-start items-center relative gap-2 px-4 py-1.5 rounded-full bg-green-100">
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
                d="M6.88333 2.878C7.16733 1.70733 8.83267 1.70733 9.11667 2.878C9.15928 3.05387 9.24281 3.21719 9.36047 3.35467C9.47813 3.49215 9.62659 3.5999 9.79377 3.66916C9.96094 3.73843 10.1421 3.76723 10.3225 3.75325C10.5029 3.73926 10.6775 3.68287 10.832 3.58867C11.8607 2.962 13.0387 4.13933 12.412 5.16867C12.3179 5.3231 12.2616 5.49756 12.2477 5.67785C12.2337 5.85814 12.2625 6.03918 12.3317 6.20625C12.4009 6.37333 12.5085 6.52172 12.6458 6.63937C12.7831 6.75702 12.9463 6.8406 13.122 6.88333C14.2927 7.16733 14.2927 8.83267 13.122 9.11667C12.9461 9.15928 12.7828 9.24281 12.6453 9.36047C12.5079 9.47813 12.4001 9.62659 12.3308 9.79377C12.2616 9.96094 12.2328 10.1421 12.2468 10.3225C12.2607 10.5029 12.3171 10.6775 12.4113 10.832C13.038 11.8607 11.8607 13.0387 10.8313 12.412C10.6769 12.3179 10.5024 12.2616 10.3222 12.2477C10.1419 12.2337 9.96082 12.2625 9.79375 12.3317C9.62667 12.4009 9.47828 12.5085 9.36063 12.6458C9.24298 12.7831 9.1594 12.9463 9.11667 13.122C8.83267 14.2927 7.16733 14.2927 6.88333 13.122C6.84072 12.9461 6.75719 12.7828 6.63953 12.6453C6.52187 12.5079 6.37341 12.4001 6.20623 12.3308C6.03906 12.2616 5.85789 12.2328 5.67748 12.2468C5.49706 12.2607 5.3225 12.3171 5.168 12.4113C4.13933 13.038 2.96133 11.8607 3.588 10.8313C3.68207 10.6769 3.73837 10.5024 3.75232 10.3222C3.76628 10.1419 3.7375 9.96082 3.66831 9.79375C3.59913 9.62667 3.49151 9.47828 3.35418 9.36063C3.21686 9.24298 3.05371 9.1594 2.878 9.11667C1.70733 8.83267 1.70733 7.16733 2.878 6.88333C3.05387 6.84072 3.21719 6.75719 3.35467 6.63953C3.49215 6.52187 3.5999 6.37341 3.66916 6.20623C3.73843 6.03906 3.76723 5.85789 3.75325 5.67748C3.73926 5.49706 3.68287 5.3225 3.58867 5.168C2.962 4.13933 4.13933 2.96133 5.16867 3.588C5.83267 3.99333 6.69933 3.63467 6.88333 2.878Z"
                stroke="#0B6B3A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 8C10 8.53043 9.78929 9.03914 9.41421 9.41421C9.03914 9.78929 8.53043 10 8 10C7.46957 10 6.96086 9.78929 6.58579 9.41421C6.21071 9.03914 6 8.53043 6 8C6 7.46957 6.21071 6.96086 6.58579 6.58579C6.96086 6.21071 7.46957 6 8 6C8.53043 6 9.03914 6.21071 9.41421 6.58579C9.78929 6.96086 10 7.46957 10 8Z"
                stroke="#0B6B3A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-sm font-medium text-center text-[#0b6b3a]">
              Backoffice tout-en-un
            </p>
          </div>
          <div className="flex flex-col justify-start items-center self-stretch relative">
            <p className="self-stretch w-[1248px] text-4xl font-bold text-center text-slate-900">
              Gérez tout depuis une interface unique
            </p>
          </div>
          <div className="flex flex-col justify-start items-center w-[672px] relative">
            <p className="text-lg text-center text-slate-600">
              <span className="text-lg text-center text-slate-600"
                >Notre backoffice intuitif vous permet de créer, configurer et piloter vos</span
              ><br /><span className="text-lg text-center text-slate-600"
                >campagnes en toute autonomie</span
              >
            </p>
          </div>
        </div>
        <div className="self-stretch h-[424px] relative">
          <div className="flex flex-col justify-start items-start w-72 absolute left-0 top-0 pb-5">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Générateur QR Codes
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Créez et téléchargez vos QR</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >codes uniques en masse</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-80 top-0">
            <div className="self-stretch h-[206px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  CRM Participants
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Collectez et gérez vos</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >participants avec segmentation</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >avancée</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-[640px] top-0 pb-5">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
                    d="M12 6V4M12 6C11.4696 6 10.9609 6.21071 10.5858 6.58579C10.2107 6.96086 10 7.46957 10 8C10 8.53043 10.2107 9.03914 10.5858 9.41421C10.9609 9.78929 11.4696 10 12 10M12 6C12.5304 6 13.0391 6.21071 13.4142 6.58579C13.7893 6.96086 14 7.46957 14 8C14 8.53043 13.7893 9.03914 13.4142 9.41421C13.0391 9.78929 12.5304 10 12 10M12 10V20M6 18C6.53043 18 7.03914 17.7893 7.41421 17.4142C7.78929 17.0391 8 16.5304 8 16C8 15.4696 7.78929 14.9609 7.41421 14.5858C7.03914 14.2107 6.53043 14 6 14M6 18C5.46957 18 4.96086 17.7893 4.58579 17.4142C4.21071 17.0391 4 16.5304 4 16C4 15.4696 4.21071 14.9609 4.58579 14.5858C4.96086 14.2107 5.46957 14 6 14M6 18V20M6 14V4M18 18C18.5304 18 19.0391 17.7893 19.4142 17.4142C19.7893 17.0391 20 16.5304 20 16C20 15.4696 19.7893 14.9609 19.4142 14.5858C19.0391 14.2107 18.5304 14 18 14M18 18C17.4696 18 16.9609 17.7893 16.5858 17.4142C16.2107 17.0391 16 16.5304 16 16C16 15.4696 16.2107 14.9609 16.5858 14.5858C16.9609 14.2107 17.4696 14 18 14M18 18V20M18 14V4"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Configuration jeux
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Paramétrez entièrement vos jeux :</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >règles, lots, durée, visuels</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-[960px] top-0 pb-5">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
                    d="M9 19V13C9 12.4696 8.78929 11.9609 8.41421 11.5858C8.03914 11.2107 7.53043 11 7 11H5C4.46957 11 3.96086 11.2107 3.58579 11.5858C3.21071 11.9609 3 12.4696 3 13V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H7C7.53043 21 8.03914 20.7893 8.41421 20.4142C8.78929 20.0391 9 19.5304 9 19ZM9 19V9C9 8.46957 9.21071 7.96086 9.58579 7.58579C9.96086 7.21071 10.4696 7 11 7H13C13.5304 7 14.0391 7.21071 14.4142 7.58579C14.7893 7.96086 15 8.46957 15 9V19M9 19C9 19.5304 9.21071 20.0391 9.58579 20.4142C9.96086 20.7893 10.4696 21 11 21H13C13.5304 21 14.0391 20.7893 14.4142 20.4142C14.7893 20.0391 15 19.5304 15 19M15 19V5C15 4.46957 15.2107 3.96086 15.5858 3.58579C15.9609 3.21071 16.4696 3 17 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H17C16.4696 21 15.9609 20.7893 15.5858 20.4142C15.2107 20.0391 15 19.5304 15 19Z"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Analytics temps réel
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Suivez vos KPIs : scans,</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >conversions, engagement, ROI</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-0 top-[238px]">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Gestion des lots
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Définissez vos récompenses et</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >gérez les tirages au sort</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-80 top-[238px]">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
                    d="M15 17H20L18.595 15.595C18.4063 15.4063 18.2567 15.1822 18.1546 14.9357C18.0525 14.6891 18 14.4249 18 14.158V11C18.0002 9.75894 17.6156 8.54834 16.8992 7.53489C16.1829 6.52144 15.17 5.75496 14 5.341V5C14 4.46957 13.7893 3.96086 13.4142 3.58579C13.0391 3.21071 12.5304 3 12 3C11.4696 3 10.9609 3.21071 10.5858 3.58579C10.2107 3.96086 10 4.46957 10 5V5.341C7.67 6.165 6 8.388 6 11V14.159C6 14.697 5.786 15.214 5.405 15.595L4 17H9M15 17V18C15 18.7956 14.6839 19.5587 14.1213 20.1213C13.5587 20.6839 12.7956 21 12 21C11.2044 21 10.4413 20.6839 9.87868 20.1213C9.31607 19.5587 9 18.7956 9 18V17M15 17H9"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Notifications
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Envoyez des push, emails et SMS</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >à vos participants</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-[640px] top-[238px]">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
                    d="M7.00001 16C6.01503 16.0011 5.06427 15.6388 4.32988 14.9823C3.5955 14.3259 3.12913 13.4216 3.02012 12.4427C2.91112 11.4638 3.16714 10.479 3.73915 9.67714C4.31115 8.87526 5.15891 8.31263 6.12001 8.09703C5.84193 6.80012 6.09044 5.44586 6.81086 4.33218C7.53128 3.21849 8.6646 2.43661 9.96151 2.15853C11.2584 1.88045 12.6127 2.12895 13.7264 2.84937C14.84 3.56979 15.6219 4.70312 15.9 6.00003H16C17.24 5.99878 18.4361 6.45831 19.3563 7.2894C20.2765 8.12049 20.8551 9.26386 20.9797 10.4975C21.1043 11.7312 20.7661 12.9672 20.0307 13.9655C19.2953 14.9638 18.2152 15.6533 17 15.9M9.00001 19L12 22M12 22L15 19M12 22V10"
                    stroke="#16A34A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Export données
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Téléchargez vos données en CSV,</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >Excel ou via API</span
                  >
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-72 absolute left-[960px] top-[238px]">
            <div className="self-stretch h-[186px] relative rounded bg-white border border-slate-200">
              <div className="flex justify-center items-center w-12 absolute left-[25px] top-[25px] py-3 rounded bg-green-50">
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
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[89px]">
                <p className="text-base font-semibold text-left text-slate-900">
                  Multi-campagnes
                </p>
              </div>
              <div className="flex flex-col justify-start items-start w-[238px] absolute left-[25px] top-[121px]">
                <p className="text-sm text-left text-slate-600">
                  <span className="text-sm text-left text-slate-600"
                    >Gérez plusieurs campagnes</span
                  ><br /><span className="text-sm text-left text-slate-600"
                    >simultanément</span
                  >
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start items-center self-stretch">
          <Button variant="solid-green" icon={<ChevronRightIcon />} iconPosition="right">
            Demander un accès au backoffice
          </Button>
        </div>
      </div>
    </div>
  );
}
