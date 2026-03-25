import React from "react";
import Image from "next/image";
const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "ÎÇãÇÊ ßÔÝíÉ ãÚÊãÏÉ",
    description: "ãØÇÈÞÉ ááãæÇÕÝÇÊ ÇáÑÓãíÉ",
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "ÇÓÊÈÏÇá Óåá",
    description: "ÊÛííÑ ÇáãÞÇÓ ÎáÇá 48 ÓÇÚÉ",
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "ÏÝÚ Âãä",
    description: "ÏÝÚ ÚäÏ ÇáÇÓÊáÇã Ãæ ÊÍæíá",
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "ÊÌåíÒ ãÚÓßÑÇÊ",
    description: "ÎÕæãÇÊ ÎÇÕÉ ááßãíÇÊ ÇáßÈíÑÉ",
  },
];
const HeroFeature = () => {
  return (
    <div className="max-w-[1060px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="flex flex-wrap items-center justify-between gap-7.5 xl:gap-12.5 mt-10 bg-white p-6 rounded-2xl shadow-1 border border-gray-3">
        {featureData.map((item, key) => (
          <div className="flex items-center gap-4 group" key={key}>
            <div className="bg-green-light-6 p-2 rounded-lg group-hover:bg-green-light-5 transition-colors">
               <Image src={item.img} alt="icons" width={40} height={41} />
            </div>
            <div>
              <h3 className="font-bold text-custom-sm text-dark uppercase">{item.title}</h3>
              <p className="text-2xs text-body">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default HeroFeature;
