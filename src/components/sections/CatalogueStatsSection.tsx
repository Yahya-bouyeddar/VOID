export function CatalogueStatsSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-24 py-[65px] bg-white border border-gray-200">
      <div className="flex justify-center items-start self-stretch relative gap-8 min-h-[100px]">
        {/* 500K+ - TrendingUp */}
        <div className="self-stretch w-72 relative min-h-[100px]">
          <div className="flex justify-center items-start w-72 absolute left-0 top-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M17.3333 9.3335H28M28 9.3335V20.0002M28 9.3335L17.3333 20.0002L12 14.6668L4 22.6668"
                stroke="#16A34A"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-10">
            <p className="text-3xl font-bold text-center text-slate-900">
              500K+
            </p>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-[76px]">
            <p className="text-sm text-center text-slate-600">
              Interactions mensuelles
            </p>
          </div>
        </div>
        {/* 50+ - Users */}
        <div className="self-stretch w-72 relative min-h-[100px]">
          <div className="flex justify-center items-start w-72 absolute left-0 top-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M22.6667 26.6668H29.3334V24.0002C29.3333 23.1689 29.0742 22.3583 28.5922 21.681C28.1102 21.0037 27.4291 20.4935 26.6437 20.2212C25.8583 19.9489 25.0075 19.928 24.2097 20.1615C23.4119 20.395 22.7066 20.8713 22.192 21.5242M22.6667 26.6668H9.33335M22.6667 26.6668V24.0002C22.6667 23.1255 22.4987 22.2895 22.192 21.5242M22.192 21.5242C21.6969 20.2868 20.8424 19.2261 19.7387 18.479C18.635 17.7319 17.3328 17.3326 16 17.3326C14.6672 17.3326 13.365 17.7319 12.2614 18.479C11.1577 19.2261 10.3032 20.2868 9.80802 21.5242M9.33335 26.6668H2.66669V24.0002C2.66675 23.1689 2.9258 22.3583 3.40784 21.681C3.88987 21.0037 4.57093 20.4935 5.35635 20.2212C6.14177 19.9489 6.99252 19.928 7.79034 20.1615C8.58815 20.395 9.29339 20.8713 9.80802 21.5242M9.33335 26.6668V24.0002C9.33335 23.1255 9.50135 22.2895 9.80802 21.5242M20 9.3335C20 10.3944 19.5786 11.4118 18.8284 12.1619C18.0783 12.9121 17.0609 13.3335 16 13.3335C14.9392 13.3335 13.9217 12.9121 13.1716 12.1619C12.4214 11.4118 12 10.3944 12 9.3335C12 8.27263 12.4214 7.25521 13.1716 6.50507C13.9217 5.75492 14.9392 5.3335 16 5.3335C17.0609 5.3335 18.0783 5.75492 18.8284 6.50507C19.5786 7.25521 20 8.27263 20 9.3335ZM28 13.3335C28 14.0407 27.7191 14.719 27.219 15.2191C26.7189 15.7192 26.0406 16.0002 25.3334 16.0002C24.6261 16.0002 23.9478 15.7192 23.4477 15.2191C22.9476 14.719 22.6667 14.0407 22.6667 13.3335C22.6667 12.6263 22.9476 11.948 23.4477 11.4479C23.9478 10.9478 24.6261 10.6668 25.3334 10.6668C26.0406 10.6668 26.7189 10.9478 27.219 11.4479C27.7191 11.948 28 12.6263 28 13.3335ZM9.33335 13.3335C9.33335 14.0407 9.0524 14.719 8.55231 15.2191C8.05221 15.7192 7.37393 16.0002 6.66669 16.0002C5.95944 16.0002 5.28117 15.7192 4.78107 15.2191C4.28097 14.719 4.00002 14.0407 4.00002 13.3335C4.00002 12.6263 4.28097 11.948 4.78107 11.4479C5.28117 10.9478 5.95944 10.6668 6.66669 10.6668C7.37393 10.6668 8.05221 10.9478 8.55231 11.4479C9.0524 11.948 9.33335 12.6263 9.33335 13.3335Z"
                stroke="#16A34A"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-10">
            <p className="text-3xl font-bold text-center text-slate-900">
              50+
            </p>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-[76px]">
            <p className="text-sm text-center text-slate-600">
              Marques partenaires
            </p>
          </div>
        </div>
        {/* 98% - Star */}
        <div className="self-stretch w-72 relative min-h-[100px]">
          <div className="flex justify-center items-start w-72 absolute left-0 top-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M14.732 3.90245C15.132 2.67445 16.8693 2.67445 17.268 3.90245L19.2933 10.1344C19.3805 10.4018 19.5499 10.6347 19.7774 10.7999C20.0049 10.9652 20.2788 11.0542 20.56 11.0544H27.1133C28.4053 11.0544 28.9413 12.7078 27.8973 13.4678L22.596 17.3184C22.3683 17.484 22.1988 17.7174 22.1119 17.9852C22.0249 18.2529 22.025 18.5414 22.112 18.8091L24.136 25.0411C24.536 26.2704 23.1293 27.2918 22.0853 26.5318L16.784 22.6811C16.5562 22.5155 16.2817 22.4263 16 22.4263C15.7183 22.4263 15.4439 22.5155 15.216 22.6811L9.91467 26.5318C8.87067 27.2918 7.464 26.2691 7.864 25.0411L9.88801 18.8091C9.97504 18.5414 9.97509 18.2529 9.88815 17.9852C9.80121 17.7174 9.63173 17.484 9.40401 17.3184L4.10267 13.4678C3.05734 12.7078 3.59601 11.0544 4.88667 11.0544H11.4387C11.7201 11.0545 11.9943 10.9656 12.222 10.8003C12.4498 10.6351 12.6194 10.402 12.7067 10.1344L14.732 3.90245Z"
                stroke="#16A34A"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-10">
            <p className="text-3xl font-bold text-center text-slate-900">
              98%
            </p>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-[76px]">
            <p className="text-sm text-center text-slate-600">
              Taux de satisfaction
            </p>
          </div>
        </div>
        {/* 24/7 - LifeBuoy/Support */}
        <div className="self-stretch w-72 relative min-h-[100px]">
          <div className="flex justify-center items-start w-72 absolute left-0 top-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M24.4853 7.51467L19.7707 12.2293M24.4853 7.51467C22.2349 5.26423 19.1826 4 16 4C12.8174 4 9.7651 5.26423 7.51467 7.51467M24.4853 7.51467C26.7358 9.7651 28 12.8174 28 16C28 17.5759 27.6896 19.1363 27.0866 20.5922C26.4835 22.0481 25.5996 23.371 24.4853 24.4853M19.7707 12.2293C18.7705 11.2291 17.4145 10.6667 16 10.6667C14.5855 10.6667 13.2295 11.2291 12.2293 12.2293M19.7707 12.2293C20.7709 13.2295 21.3333 14.5855 21.3333 16C21.3333 17.4145 20.7709 18.7705 19.7707 19.7707M19.7707 19.7707L24.4853 24.4853M19.7707 19.7707C18.7705 20.7709 17.4145 21.3333 16 21.3333C14.5855 21.3333 13.2295 20.7709 12.2293 19.7707M24.4853 24.4853C23.371 25.5996 22.0481 26.4835 20.5922 27.0866C19.1363 27.6896 17.5759 28 16 28C14.4241 28 12.8637 27.6896 11.4078 27.0866C9.95189 26.4835 8.62897 25.5996 7.51467 24.4853M12.2293 12.2293L7.51467 7.51467M12.2293 12.2293C11.2291 13.2295 10.6667 14.5855 10.6667 16C10.6667 17.4145 11.2291 18.7705 12.2293 19.7707M7.51467 7.51467C5.26423 9.7651 4 12.8174 4 16C4 17.5759 4.31039 19.1363 4.91345 20.5922C5.5165 22.0481 6.40036 23.371 7.51467 24.4853M12.2293 19.7707L7.51467 24.4853"
                stroke="#16A34A"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-10">
            <p className="text-3xl font-bold text-center text-slate-900">
              24/7
            </p>
          </div>
          <div className="flex flex-col justify-start items-center w-72 absolute left-0 top-[76px]">
            <p className="text-sm text-center text-slate-600">
              Support technique
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
