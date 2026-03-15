import { Button } from "../ui/Button";

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" preserveAspectRatio="none">
    <path d="M6.66667 5.83333V2.5M13.3333 5.83333V2.5M5.83333 9.16667H14.1667M4.16667 17.5H15.8333C16.2754 17.5 16.6993 17.3244 17.0118 17.0118C17.3244 16.6993 17.5 16.2754 17.5 15.8333V5.83333C17.5 5.39131 17.3244 4.96738 17.0118 4.65482C16.6993 4.34226 16.2754 4.16667 15.8333 4.16667H4.16667C3.72464 4.16667 3.30072 4.34226 2.98816 4.65482C2.67559 4.96738 2.5 5.39131 2.5 5.83333V15.8333C2.5 16.2754 2.67559 16.6993 2.98816 17.0118C3.30072 17.3244 3.72464 17.5 4.16667 17.5Z" stroke="#B01219" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" preserveAspectRatio="none">
    <path d="M2.5 6.6665L9.075 11.0498C9.34888 11.2326 9.67075 11.3301 10 11.3301C10.3292 11.3301 10.6511 11.2326 10.925 11.0498L17.5 6.6665M4.16667 15.8332H15.8333C16.2754 15.8332 16.6993 15.6576 17.0118 15.345C17.3244 15.0325 17.5 14.6085 17.5 14.1665V5.83317C17.5 5.39114 17.3244 4.96722 17.0118 4.65466C16.6993 4.3421 16.2754 4.1665 15.8333 4.1665H4.16667C3.72464 4.1665 3.30072 4.3421 2.98816 4.65466C2.67559 4.96722 2.5 5.39114 2.5 5.83317V14.1665C2.5 14.6085 2.67559 15.0325 2.98816 15.345C3.30072 15.6576 3.72464 15.8332 4.16667 15.8332Z" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function CTASection() {
  return (
    <div className="flex flex-col justify-start items-start w-full px-6 md:px-12 lg:px-20 bg-gradient-to-r from-red-600 to-[#b01219]">
      <div className="flex flex-col justify-start items-start self-stretch gap-4 px-4 py-12 md:py-20">
        <div className="flex flex-col justify-start items-center self-stretch relative">
          <p className="self-stretch text-2xl md:text-3xl lg:text-4xl font-bold text-center text-white">
            Prêt à transformer votre marketing ?
          </p>
        </div>
        <div className="flex flex-col justify-start items-center self-stretch relative">
          <p className="self-stretch text-lg text-center text-red-50">
            Rejoignez les marques qui engagent leurs fans avec YouCanWin
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center sm:items-start self-stretch gap-4 pt-4">
          <Button variant="cta-white" size="lg" icon={<CalendarIcon />} iconPosition="left" className="h-[60px]">
            Planifier une démo gratuite
          </Button>
          <Button variant="cta-ghost" size="lg" icon={<MailIcon />} iconPosition="left" className="h-[60px] px-[34px]">
            Nous contacter
          </Button>
        </div>
      </div>
    </div>
  );
}
