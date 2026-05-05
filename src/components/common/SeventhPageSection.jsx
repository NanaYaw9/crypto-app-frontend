function SeventhPageSection() {
  return (
    <section className="bg-white px-5 py-16 sm:px-7 lg:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1220px]">

        {/* Text + email signup */}
        <div className="max-w-[520px]">
          <h2 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0a0b0d] sm:text-[52px] lg:text-[62px]">
            Take control of your money
          </h2>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#4b5565] sm:text-[17px]">
            Start your portfolio today and discover crypto
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:max-w-[460px]">
            <input
              type="email"
              placeholder="satoshi@nakamoto.com"
              className="h-[52px] flex-1 rounded-xl border border-[#d1d9e6] px-4 text-[16px] text-[#0a0b0d] outline-none transition-shadow placeholder:text-[#8a93a3] focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/20"
            />
            <button
              type="button"
              className="h-[52px] rounded-full bg-[#1652f0] px-7 text-[16px] font-semibold text-white transition-colors hover:bg-[#0c46df]"
            >
              Sign up
            </button>
          </div>
        </div>

        {/* Crypto icons cluster */}
        <div className="relative mx-auto mt-12 flex h-[400px] w-full max-w-[500px] items-center justify-center sm:h-[460px] lg:mt-14 lg:h-[500px]">

          {/* Algorand - top center */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[110px] w-[110px] sm:h-[125px] sm:w-[125px] lg:h-[140px] lg:w-[140px] rounded-full bg-[#0d0d0d] flex items-center justify-center shadow-md">
            <svg viewBox="0 0 60 60" className="h-[52%] w-[52%]" fill="white">
              <path d="M10 50 L22 15 L30 35 L38 15 L50 50 L42 50 L38 38 L30 50 L22 38 L18 50 Z" />
            </svg>
          </div>

          {/* Coinbase - middle left */}
          <div className="absolute top-1/2 left-[2%] -translate-y-1/2 h-[120px] w-[120px] sm:h-[138px] sm:w-[138px] lg:h-[155px] lg:w-[155px] rounded-full bg-[#1652f0] flex items-center justify-center shadow-md">
            <svg viewBox="0 0 40 40" className="h-[58%] w-[58%]" fill="white">
              <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
            </svg>
          </div>

          {/* Arrow - middle right */}
          <div className="absolute top-1/2 right-[2%] -translate-y-1/2 h-[110px] w-[110px] sm:h-[125px] sm:w-[125px] lg:h-[140px] lg:w-[140px] rounded-full bg-[#f5b500] flex items-center justify-center shadow-md">
            <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>

          {/* Bitcoin - center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[128px] w-[128px] sm:h-[148px] sm:w-[148px] lg:h-[165px] lg:w-[165px] rounded-full bg-[#f7931a] flex items-center justify-center shadow-lg z-10">
            <svg viewBox="0 0 64 64" className="h-[52%] w-[52%]">
              <path d="M46.11 27.441c.636-4.258-2.606-6.547-7.039-8.074l1.438-5.768-3.512-.875-1.4 5.616c-.922-.23-1.87-.447-2.812-.662l1.41-5.653-3.509-.875-1.439 5.766c-.764-.174-1.514-.346-2.242-.527l.004-.018-4.842-1.209-.934 3.75s2.605.597 2.55.634c1.422.355 1.679 1.296 1.636 2.042l-1.638 6.571c.098.025.225.061.365.117l-.37-.092-2.297 9.205c-.174.432-.615 1.08-1.609.834.035.051-2.552-.637-2.552-.637l-1.743 4.02 4.57 1.139c.85.213 1.683.436 2.502.646l-1.453 5.835 3.507.875 1.44-5.772c.957.26 1.887.499 2.798.724l-1.434 5.745 3.511.875 1.453-5.823c5.987 1.133 10.489.676 12.384-4.739 1.527-4.36-.076-6.875-3.226-8.515 2.294-.529 4.022-2.038 4.483-5.155zm-8.022 11.249c-1.085 4.36-8.426 2.003-10.806 1.412l1.928-7.729c2.38.594 10.012 1.77 8.878 6.317zm1.086-11.312c-.99 3.966-7.1 1.951-9.082 1.457l1.748-7.01c1.982.494 8.365 1.416 7.334 5.553z" fill="white"/>
            </svg>
          </div>

          {/* Dogecoin - bottom left */}
          <div className="absolute bottom-[2%] left-[10%] h-[110px] w-[110px] sm:h-[125px] sm:w-[125px] lg:h-[142px] lg:w-[142px] rounded-full bg-[#c2a633] flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-[42px] sm:text-[48px] lg:text-[54px] leading-none">Ð</span>
          </div>

          {/* Cardano - bottom right */}
          <div className="absolute bottom-[2%] right-[10%] h-[115px] w-[115px] sm:h-[132px] sm:w-[132px] lg:h-[150px] lg:w-[150px] rounded-full bg-[#2b4ecf] flex items-center justify-center shadow-md">
            <svg viewBox="0 0 60 60" className="h-[65%] w-[65%]" fill="white" opacity="0.9">
              <circle cx="30" cy="7" r="3.2"/>
              <circle cx="43" cy="13" r="2.6"/>
              <circle cx="51" cy="26" r="3.2"/>
              <circle cx="47" cy="41" r="2.6"/>
              <circle cx="36" cy="51" r="3.2"/>
              <circle cx="24" cy="51" r="2.6"/>
              <circle cx="13" cy="41" r="3.2"/>
              <circle cx="9" cy="26" r="2.6"/>
              <circle cx="17" cy="13" r="3.2"/>
              <circle cx="30" cy="18" r="2.3"/>
              <circle cx="39" cy="23" r="1.9"/>
              <circle cx="42" cy="33" r="2.3"/>
              <circle cx="36" cy="43" r="1.9"/>
              <circle cx="24" cy="43" r="2.3"/>
              <circle cx="18" cy="33" r="1.9"/>
              <circle cx="21" cy="23" r="2.3"/>
              <circle cx="30" cy="30" r="2.8"/>
            </svg>
          </div>

          {/* Ethereum - bottom center */}
          <div className="absolute bottom-[-2%] left-1/2 -translate-x-1/2 h-[112px] w-[112px] sm:h-[128px] sm:w-[128px] lg:h-[145px] lg:w-[145px] rounded-full bg-[#8ea3d4] flex items-center justify-center shadow-md">
            <svg viewBox="0 0 32 32" className="h-[48%] w-[48%]" fill="white">
              <path d="M16 2L6 16.5l10 5.5 10-5.5z" opacity="0.85"/>
              <path d="M6 16.5L16 30l10-13.5-10 5.5z" opacity="0.65"/>
            </svg>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-14 border-t border-[#e8edf4] pt-8 text-center">
          <p className="text-[13px] text-[#596273]">
            DEX trading is offered by Coinbase Bermuda Technologies Ltd.
          </p>
          <p className="mx-auto mt-3 max-w-[780px] text-[12px] leading-[1.7] text-[#8a93a3]">
            Products and features may not be available in all regions. Information is for or informational purposes only,
            and is not (i) an offer, or solicitation of an offer, to invest in, or to buy or sell, any interests or shares,
            or to participate in any investment or trading strategy or (ii) intended to provide accounting, legal, or tax
            advice, or investment recommendations. Trading cryptocurrency comes with risk.
          </p>
        </div>

      </div>
    </section>
  );
}

export default SeventhPageSection;
