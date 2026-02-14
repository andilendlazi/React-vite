
const Selection = () => {
  return (
    <div className="bg-stone-300 min-h-screen w-full font-DancingScript flex flex-col">
      {/* From message box */}
      <div className="bg-stone-300 py-4 w-full border-2 rounded-b-2xl flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-16 px-4">
        <h1 className="text-base sm:text-lg m-2 flex items-center">From : Andile</h1>
        <div className="m-2">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="red"
            className="transition-transform group-hover:scale-125"
          >
            <path d="M12 21s-6.716-4.684-10-9.64C-1.19 7.054.462 2.5 5 2.5c2.54 0 4 2 4 2s1.46-2 4-2c4.539 0 6.19 4.554 3 8.86C18.716 16.315 12 21 12 21z" />
          </svg>
        </div>
        <h3 className="text-base sm:text-lg m-2">Happy Valentine's Day</h3>
      </div>

      {/* dedicated space for the message box */}
      <div className="flex-1 w-full flex flex-col justify-center px-6">
        <h1 className="text-base sm:text-xl md:text-xl lg:text-xl font-DancingScript text-center max-w-3xl mx-auto leading-relaxed">
            Hi, Happy Valentine's Day Mfethu, I hope you have a great day.
            I just wanted to let you know that i enjoy ukukhuluma nawe nokuba nawe, even my heart skip a beat everytime I see you😄.
            I hope you like this little surprise I made for you, I know it's not much but I just wanted to make something special for you.

            
        </h1>

        <button
          onClick={() => alert("I hope this made you smile, noma ngiythumele late, kuwumsebenzi uku coder lento😄.")}
          className="bg-red-800 hover:bg-red-900 text-white px-4 py-2 rounded-full font-semibold transition active:scale-95 mt-8 flex justify-center items-center mx-auto"
        >
          Press Me.
        </button>
      </div>

      {/* To message box */}
      <div className="bg-stone-300 py-4 w-full border-2 rounded-t-2xl flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-16 px-4">
        <h1 className="text-base m-2">To: Samkele Mthethwa.</h1>
        <h2 className="text-base m-2">Made with love by Andile. :)</h2>
      </div>
    </div>
  )
}

export default Selection