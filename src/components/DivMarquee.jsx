export default function Marquee({ text, imgSrc }) {
  return (
    <div className="flex flex-col-reverse h-17 min-w-[150px] bg-[#C0C0C0] text-white items-center justify-center mx-8 rounded-2xl shadow-lg text-lg font-semibold text-center p-2">
      <div className="text-[#373737] fixed px-3 py-2 rounded-xl place-content-center">
        <span>{text}</span>
      </div>
      <div className="border mb-35 h-15 flex flex-col-reverse place-content-center">
        <img src={imgSrc} alt="" className="w-21" />
      </div>
    </div>
  );
}
