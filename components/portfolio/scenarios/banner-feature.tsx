import Image from "next/image";

type Props = {
  appBadge: string;
  bannerBadge: string;
  image: string;
  requestTitle: string;
  requestLead: string;
  requirements: readonly string[];
};

export function BannerFeature({ appBadge, bannerBadge, image, requestTitle, requestLead, requirements }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-center mt-8 mb-4">
      <div className="relative w-full max-w-[340px] mx-auto bg-black rounded-3xl p-2 border-2 border-phone-bezel shadow-phone-a">
        <Image src={image} alt={appBadge} width={680} height={1360} className="w-full h-auto rounded-3xl block" />
        <span className="absolute top-[49%] -left-[120px] max-lg:left-2.5 max-lg:top-[-20px] bg-accent text-white px-3.5 py-2.5 rounded-md text-sm font-semibold whitespace-nowrap flex items-center gap-1.5 shadow-bubble">
          {bannerBadge}
        </span>
        <span className="absolute bottom-[25%] -right-[100px] max-lg:right-2.5 max-lg:bottom-[-20px] bg-accent text-white px-3.5 py-2.5 rounded-md text-sm font-semibold whitespace-nowrap flex items-center gap-1.5 shadow-bubble">
          {appBadge}
        </span>
      </div>

      <div>
        <h3 className="text-3xl font-bold mb-3">{requestTitle}</h3>
        <p className="text-text-dim text-md leading-[1.6] mb-[18px]">{requestLead}</p>
        <ul className="list-none p-0">
          {requirements.map((r) => (
            <li
              key={r}
              className="flex items-start gap-2.5 py-2 text-md text-text-dim [&::before]:content-['→'] [&::before]:text-accent [&::before]:font-bold [&::before]:flex-shrink-0"
            >
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
