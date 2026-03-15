export function TransformezVentesSection() {
  return (
    <div className="flex flex-col justify-start items-start self-stretch px-24 py-20 bg-gradient-to-r from-green-600 to-[#0b6b3a]">
      <div className="flex flex-col justify-start items-center self-stretch gap-6">
        <div className="flex flex-col justify-start items-center self-stretch relative">
          <p className="self-stretch w-[1248px] text-4xl font-bold text-center text-white">
            Transformez vos ventes en expérience mémorable
          </p>
        </div>
        <div className="flex flex-col justify-start items-center w-[768px] relative">
          <p className="text-lg text-center text-green-50">
            <span className="text-lg text-center text-green-50">
              YouCanWin offre à vos clients plus qu'un produit : une expérience
              interactive
            </span>
            <br />
            <span className="text-lg text-center text-green-50">
              complète autour du football
            </span>
          </p>
        </div>
        <div className="flex justify-center items-start self-stretch relative gap-6 pt-6">
          {/* Card 1 – Engagement immédiat */}
          <div className="self-stretch w-[400px] min-h-[220px] relative rounded bg-white/10 backdrop-blur">
            <div className="flex justify-center items-center w-16 h-16 absolute left-[168px] top-8 rounded bg-white/20">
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
                  d="M17.3333 13.3333V4L5.33334 18.6667H14.6667V28L26.6667 13.3333H17.3333Z"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-28">
              <p className="text-xl font-semibold text-center text-white">
                Engagement immédiat
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-[148px]">
              <p className="text-base text-center text-green-50">
                <span className="text-base text-center text-green-50">
                  Chaque produit devient une opportunité
                </span>
                <br />
                <span className="text-base text-center text-green-50">
                  de jeu
                </span>
              </p>
            </div>
          </div>

          {/* Card 2 – Fidélisation naturelle */}
          <div className="self-stretch w-[400px] min-h-[220px] relative rounded bg-white/10 backdrop-blur">
            <div className="flex justify-center items-center w-16 h-16 absolute left-[168px] top-8 rounded bg-white/20">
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
                  d="M5.75732 8.42389C5.20016 8.98104 4.7582 9.64248 4.45667 10.3704C4.15514 11.0984 3.99994 11.8786 3.99994 12.6666C3.99994 13.4545 4.15514 14.2347 4.45667 14.9627C4.7582 15.6906 5.20016 16.3521 5.75732 16.9092L16 27.1519L26.2427 16.9092C27.3679 15.784 28 14.2579 28 12.6666C28 11.0752 27.3679 9.54911 26.2427 8.42389C25.1174 7.29866 23.5913 6.66652 22 6.66652C20.4087 6.66652 18.8825 7.29866 17.7573 8.42389L16 10.1812L14.2427 8.42389C13.6855 7.86673 13.0241 7.42477 12.2961 7.12323C11.5682 6.8217 10.7879 6.6665 9.99999 6.6665C9.21205 6.6665 8.43183 6.8217 7.70387 7.12323C6.97591 7.42477 6.31448 7.86673 5.75732 8.42389Z"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-28">
              <p className="text-xl font-semibold text-center text-white">
                Fidélisation naturelle
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-[148px]">
              <p className="text-base text-center text-green-50">
                <span className="text-base text-center text-green-50">
                  Les clients reviennent pour compléter leur
                </span>
                <br />
                <span className="text-base text-center text-green-50">
                  collection
                </span>
              </p>
            </div>
          </div>

          {/* Card 3 – Viralité organique */}
          <div className="self-stretch w-[400px] min-h-[220px] relative rounded bg-white/10 backdrop-blur">
            <div className="flex justify-center items-center w-16 h-16 absolute left-[168px] top-8 rounded bg-white/20">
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
                  d="M23.6213 19.5787C22.0648 20.2842 20.3755 20.6492 18.6666 20.6492C16.9577 20.6492 15.2684 20.2842 13.7119 19.5787M25.7546 14.2107C23.2581 13.7583 20.9692 12.5264 19.2166 10.6919C17.464 8.85733 16.3378 6.51455 15.9999 4C10.0346 4 4.97594 8.16 3.95728 13.768M3.95728 19.136C4.66535 21.7582 6.24196 24.0627 8.42941 25.6727C10.6169 27.2828 13.2858 28.1033 15.9999 28C21.9653 28 27.0239 23.84 28.0426 18.232M11.5786 17.7893C11.8479 17.2507 11.9999 16.6427 11.9999 16C11.9999 15.3573 11.8479 14.7493 11.5786 14.2107C11.1755 13.4048 10.5122 12.7586 9.69607 12.3769C8.87993 11.9951 7.95878 11.9 7.08187 12.1071C6.20495 12.3141 5.42364 12.8112 4.86449 13.5178C4.30535 14.2243 4.00114 15.099 4.00114 16C4.00114 16.901 4.30535 17.7757 4.86449 18.4822C5.42364 19.1888 6.20495 19.6859 7.08187 19.8929C7.95878 20.1 8.87993 20.0049 9.69607 19.6232C10.5122 19.2414 11.1755 18.5952 11.5786 17.7893Z"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-28">
              <p className="text-xl font-semibold text-center text-white">
                Viralité organique
              </p>
            </div>
            <div className="flex flex-col justify-start items-center w-[336px] absolute left-8 top-[148px]">
              <p className="text-base text-center text-green-50">
                <span className="text-base text-center text-green-50">
                  Les fans partagent et échangent entre
                </span>
                <br />
                <span className="text-base text-center text-green-50">
                  eux
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
