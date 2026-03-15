import { useState } from "react";
import { Button } from "../ui/Button";

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" preserveAspectRatio="none">
    <path d="M6 3.33333L10.6667 8L6 12.6667" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path d="M3 12H21M3 6H21M3 18H21" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path d="M18 6L6 18M6 6L18 18" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="flex flex-col justify-start items-start w-full fixed top-0 left-0 z-50 bg-white/95 backdrop-blur-md"
      style={{ boxShadow: '0px 1px 2px 0 rgba(0,0,0,0.05)' }}
    >
      <div className="flex justify-between items-center self-stretch px-4 sm:px-8 lg:px-20 py-4">
        <div className="flex flex-row-reverse justify-start items-center gap-3">
          <div className="flex items-center gap-2">
            <p className="text-xl font-bold text-left">
              <span className="text-[#b01219]">You</span>
              <span className="text-slate-800">can</span>
              <span className="text-[#16A34A]">win</span>
            </p>
            <div className="flex items-center px-2 py-0.5 rounded-full bg-[#16A34A]/10">
              <p className="text-[10px] font-semibold text-left text-[#16A34A]">GAMES</p>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start">
            <div
              className="flex justify-center items-center w-10 h-10 relative overflow-hidden rounded-md"
              style={{
                background: 'linear-gradient(to bottom right, #16A34A, #16A34A)',
                boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative" preserveAspectRatio="none">
                <path d="M19.1667 3.33333H15.5556V1.94444C15.5556 1.48264 15.184 1.11111 14.7222 1.11111H5.27778C4.81597 1.11111 4.44444 1.48264 4.44444 1.94444V3.33333H0.833333C0.371528 3.33333 0 3.70486 0 4.16667V6.11111C0 7.35069 0.78125 8.625 2.14931 9.60764C3.24306 10.3958 4.57292 10.8958 5.96875 11.0556C7.05903 12.8646 8.33333 13.6111 8.33333 13.6111V16.1111H6.66667C5.44097 16.1111 4.44444 16.8299 4.44444 18.0556V18.4722C4.44444 18.7014 4.63194 18.8889 4.86111 18.8889H15.1389C15.3681 18.8889 15.5556 18.7014 15.5556 18.4722V18.0556C15.5556 16.8299 14.559 16.1111 13.3333 16.1111H11.6667V13.6111C11.6667 13.6111 12.941 12.8646 14.0313 11.0556C15.4306 10.8958 16.7604 10.3958 17.8507 9.60764C19.2153 8.625 20 7.35069 20 6.11111V4.16667C20 3.70486 19.6285 3.33333 19.1667 3.33333ZM3.44792 7.80556C2.60069 7.19444 2.22222 6.51389 2.22222 6.11111V5.55556H4.45139C4.48611 6.6875 4.65278 7.68056 4.89583 8.54861C4.37153 8.36806 3.88194 8.11806 3.44792 7.80556ZM17.7778 6.11111C17.7778 6.67014 17.1632 7.36458 16.5521 7.80556C16.1181 8.11806 15.625 8.36806 15.1007 8.54861C15.3438 7.68056 15.5104 6.6875 15.5451 5.55556H17.7778V6.11111Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex justify-start items-center gap-1">
          <div className="flex flex-col justify-start items-start relative px-3 py-2 rounded-md">
            <p className="text-sm font-medium text-left text-slate-700">Nos offres</p>
          </div>
          <div className="flex flex-col justify-start items-start relative px-3 py-2 rounded-md">
            <p className="text-sm font-medium text-left text-slate-700">Nos jeux</p>
          </div>
          <div className="flex flex-col justify-start items-start relative px-3 py-2 rounded-md">
            <p className="text-sm font-medium text-left text-slate-700">Album 2025</p>
          </div>
          <div className="flex flex-col justify-start items-start pl-4">
            <div className="flex justify-start items-center gap-3">
              <div className="flex flex-col justify-start items-start relative px-3 py-2 rounded-md">
                <p className="text-sm font-medium text-left text-slate-700">À propos</p>
              </div>
              <Button variant="primary" size="sm" icon={<ChevronRightIcon />} iconPosition="right">
                Demander une démo
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button type="button" className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden flex flex-col gap-1 px-4 pb-4 border-t border-slate-100 w-full">
          <div className="px-3 py-3"><p className="text-sm font-medium text-slate-700">Nos offres</p></div>
          <div className="px-3 py-3"><p className="text-sm font-medium text-slate-700">Nos jeux</p></div>
          <div className="px-3 py-3"><p className="text-sm font-medium text-slate-700">Album 2025</p></div>
          <div className="px-3 py-3"><p className="text-sm font-medium text-slate-700">À propos</p></div>
          <div className="pt-2">
            <Button variant="primary" size="sm" icon={<ChevronRightIcon />} iconPosition="right" className="w-full justify-center">
              Demander une démo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
