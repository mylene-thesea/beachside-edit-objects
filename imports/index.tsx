import svgPaths from "./svg-5dzkomxmmi";
import imgImage1 from "./32c211212e6fd50b5492a545401078b42bbc8dda.png";
import imgImage2 from "./407f93b4f48610335290f530a06b4ba9975f4778.png";
import imgImage from "./70aa523876ef10fa86fc60ac0715eb340b2a0549.png";
import imgImage3 from "./9cf581ad5ea80ac2514272f099212ce7f598a0a6.png";
import imgImage4 from "./6db8cf6d457a9a0d0f227cc1edc5d93929bea9d6.png";
import imgSceneThumbnail from "./d002d271c3dbece74fcb1b99ee942c5e229eaee8.png";
import imgSceneThumbnail1 from "./f47bb2e5cc78077d3deb50010d49028bad75b74e.png";
import imgSceneThumbnail2 from "./f2e61da543c9b195e76b68d6d4ea79e0d7b4e845.png";
import imgLayerThumbnail from "./711193a3d227d73d2a902e74af6d5948b1356589.png";
import imgLayerThumbnail1 from "./32314f097194a2a43f1306ae981e34d1158ea082.png";
import imgImage5 from "./80ecd5dfd190f1e3fc6128665306917098ed265c.png";
import imgImage6 from "./454aa38c63f22d0c18166ee981832758dd2bc9b1.png";
import imgImage7 from "./87ca41c60ced4c58edf32b7c799257837ad8817b.png";
import imgImage8 from "./cef9bb6315a37a8da69d6d251e5ff68c7b7533a6.png";
import imgImage9 from "./201d8eb6b377236e976c9ebfd0a1688a31d202a1.png";
import imgLayerBackground from "./dcf8cd88e9c8e2b7701c3abf0eca9a86d0dd484f.png";
import imgCap from "./29afe20fc0ce51b1ad18e6ef0b03fa24a642d4fa.png";

function RightSidebar({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#131316] h-[1024px] relative w-[56px]"} data-name="Right sidebar">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-x-1/2 absolute bottom-[12px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] left-1/2 rounded-[8px] size-[32px]" data-name="Button 32 / Ghost icon">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center relative size-full">
              <div className="relative shrink-0 size-[16px]" data-name="keyboard 16">
                <div className="absolute h-[13.5px] left-[0.25px] top-[1.25px] w-[15.5px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="13.5" preserveAspectRatio="none" viewBox="0 0 15.5 13.5" width="15.5">
                    <path d={svgPaths.p25e48380} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#40404a] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Cross({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="cross 16">
      <div className="absolute flex items-center justify-center left-[0.93px] size-[14.142px] top-[0.93px]">
        <div className="-rotate-45 flex-none">
          <div className="relative size-[10px]" data-name="Union">
            <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 10 10" width="10">
              <path d={svgPaths.p342b780} fill="white" id="Union" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropRight({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="drop-right">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[9.061px] items-center justify-center left-1/2 top-[calc(50%+0.27px)] w-[5.591px]">
        <div className="-scale-y-100 flex-none rotate-90">
          <div className="h-[5.591px] relative w-[9.061px]" data-name="Vector 21 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" height="5.59082" preserveAspectRatio="none" viewBox="0 0 9.06055 5.59082" width="9.06055">
              <path d={svgPaths.p2e7f67f0} fill="white" id="Vector 21 (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dropdown({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="dropdown 16">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[4.28px] left-1/2 top-[calc(50%+0.14px)] w-[7.061px]" data-name="Union">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.28039" preserveAspectRatio="none" viewBox="0 0 7.06055 4.28039" width="7.06055">
          <path d={svgPaths.p3bddaf00} fill="white" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Cursor({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-name="cursor 24">
      <div className="absolute inset-[12.5%_4.17%_4.17%_12.5%]" data-name="shape">
        <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
          <path d={svgPaths.p5a4cc00} fill="white" id="shape" />
        </svg>
      </div>
    </div>
  );
}

function RulerOff({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-name="ruler-off 16">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute flex items-center justify-center left-[-0.85px] size-[17.678px] top-[-0.84px]">
          <div className="flex-none rotate-45">
            <div className="h-[16px] relative w-[9px]" data-name="Union">
              <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 9 16" width="9">
                <path d={svgPaths.p20860600} fill="white" id="Union" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute left-[2.3px] size-[11.314px] top-[2.4px]">
          <div className="absolute inset-[-9.37%_-9.38%_-9.38%_-9.37%]">
            <svg className="block size-full" fill="none" height="13.435" preserveAspectRatio="none" viewBox="0 0 13.435 13.435" width="13.435">
              <path d={svgPaths.p10b85680} id="Line 11" stroke="white" strokeLinecap="square" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-0 border-black border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Ellipsis({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="ellipsis 16">
      <div className="absolute h-[10px] left-[7px] top-[3px] w-[2px]" data-name="Union">
        <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 2 10" width="2">
          <path d={svgPaths.p1a158f00} fill="white" id="Union" />
        </svg>
      </div>
    </div>
  );
}
type BoundingBoxProps = {
  className?: string;
  rectangle?: boolean;
  showHandles?: boolean;
  side?: boolean;
};

function BoundingBox({ className, rectangle = false, showHandles = true, side = true }: BoundingBoxProps) {
  return (
    <div className={className || "h-[158px] relative w-[206px]"} data-name="Bounding box">
      <div aria-hidden className="absolute border border-[#4570ff] border-solid inset-[-1px] pointer-events-none" />
      <div className="content-stretch flex items-start relative size-full">
        {showHandles && (
          <div className="absolute bottom-[-6px] left-[-6px] overflow-clip size-[12px]" data-name="TL Layer / Hover dots">
            <div className="absolute bg-white border border-[#4570ff] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
          </div>
        )}
        {showHandles && (
          <div className="absolute bottom-[-6px] overflow-clip right-[-6px] size-[12px]" data-name="TL Layer / Hover dots">
            <div className="absolute bg-white border border-[#4570ff] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
          </div>
        )}
        {showHandles && (
          <div className="absolute left-[-6px] overflow-clip size-[12px] top-[-6px]" data-name="TL Layer / Hover dots">
            <div className="absolute bg-white border border-[#4570ff] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
          </div>
        )}
        {showHandles && (
          <div className="absolute overflow-clip right-[-6px] size-[12px] top-[-6px]" data-name="TL Layer / Hover dots">
            <div className="absolute bg-white border border-[#4570ff] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
          </div>
        )}
        {side && (
          <div className="-translate-y-1/2 absolute h-[12px] left-[-3px] top-1/2 w-[4px]" data-name="Handle / Text / Box">
            <div className="absolute bg-white inset-0 rounded-[2px]">
              <div aria-hidden className="absolute border border-[#4570ff] border-solid inset-[-1px] pointer-events-none rounded-[3px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.15)]" />
            </div>
          </div>
        )}
        {side && (
          <div className="-translate-y-1/2 absolute h-[12px] right-[-2px] top-1/2 w-[4px]" data-name="Handle / Text / Box">
            <div className="absolute bg-white inset-0 rounded-[2px]">
              <div aria-hidden className="absolute border border-[#4570ff] border-solid inset-[-1px] pointer-events-none rounded-[3px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.15)]" />
            </div>
          </div>
        )}
        {rectangle && (
          <div className="absolute left-[8px] size-[8px] top-[8px]" data-name="Handle / Rectangle radius">
            <div className="absolute inset-[-25%_-50%_-75%_-50%]">
              <svg className="block size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                <g filter="url(#filter0_d_0_1449)" id="Ellipse 1">
                  <circle cx="8" cy="6" fill="white" r="4" />
                  <circle cx="8" cy="6" r="5" stroke="#FD4E62" strokeWidth="2" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="16" id="filter0_d_0_1449" width="16" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="1" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_0_1449" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_0_1449" mode="normal" result="shape" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
type AssetImageThumbnailProps = {
  className?: string;
  name?: boolean;
  state?: "Default" | "Hover" | "Selected";
};

function AssetImageThumbnail({ className, name = false, state = "Default" }: AssetImageThumbnailProps) {
  if (state === "Hover") {
    return (
      <button className={className || "cursor-pointer relative rounded-[8px] size-[100px]"} data-name="State=Hover">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.45)] inset-[1%_0_0_0]" data-name="mask" />
          {name && (
            <div className="absolute bg-[rgba(38,38,44,0.88)] bottom-0 content-stretch flex items-center justify-center left-0 p-[4px] right-0" data-name="Name">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[normal] min-w-px not-italic overflow-hidden relative text-[10px] text-center text-ellipsis text-white whitespace-nowrap">name</p>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </button>
    );
  }
  if (state === "Selected") {
    return (
      <div className={className || "bg-[#26262c] relative rounded-[8px] size-[100px]"} data-name="State=Selected">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
          </div>
          {name && (
            <div className="absolute bg-[rgba(38,38,44,0.88)] bottom-0 content-stretch flex items-center justify-center left-0 p-[4px] right-0" data-name="Name">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[normal] min-w-px not-italic overflow-hidden relative text-[10px] text-center text-ellipsis text-white whitespace-nowrap">name</p>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border border-[#2d88ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    );
  }
  return (
    <div className={className || "relative rounded-[8px] size-[100px]"} data-name="State=Default">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
        </div>
        {name && (
          <div className="absolute bg-[rgba(38,38,44,0.88)] bottom-0 content-stretch flex items-center justify-center left-0 p-[4px] right-0" data-name="Name">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[normal] min-w-px not-italic overflow-hidden relative text-[10px] text-center text-ellipsis text-white whitespace-nowrap">name</p>
          </div>
        )}
      </div>
      <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}
type AssetProductThumbnailProps = {
  className?: string;
  numberOfItems?: boolean;
  state?: "Default" | "Hover" | "Selected";
};

function AssetProductThumbnail({ className, numberOfItems = true, state = "Default" }: AssetProductThumbnailProps) {
  if (state === "Hover") {
    return (
      <button className={className || "bg-[#26262c] block cursor-pointer overflow-clip relative rounded-[8px] size-[100px]"} data-name="State=Hover">
        <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
        </div>
        {numberOfItems && (
          <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
              </div>
            </div>
          </div>
        )}
      </button>
    );
  }
  if (state === "Selected") {
    return (
      <div className={className || "bg-[#26262c] relative rounded-[8px] size-[100px]"} data-name="State=Selected">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
          </div>
          {numberOfItems && (
            <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
              <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                  <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border border-[#2d88ff] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    );
  }
  return (
    <div className={className || "relative rounded-[8px] size-[100px]"} data-name="State=Default">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
        </div>
        {numberOfItems && (
          <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Dropdown1({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="dropdown 16">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[4.28px] left-1/2 top-[calc(50%+0.14px)] w-[7.061px]" data-name="Union">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.28039" preserveAspectRatio="none" viewBox="0 0 7.06055 4.28039" width="7.06055">
          <path d={svgPaths.p3bddaf00} fill="white" id="Union" />
        </svg>
      </div>
    </div>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[32px]"} data-name="Logo">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[32.067px] left-1/2 top-1/2 w-[32px]" data-name="Subtract">
        <svg className="absolute block inset-0 size-full" fill="none" height="32.067" preserveAspectRatio="none" viewBox="0 0 32 32.067" width="32">
          <path d={svgPaths.p2d74a820} fill="white" id="Subtract" />
        </svg>
      </div>
    </div>
  );
}
type HeaderProps = {
  className?: string;
  downloading?: boolean;
  inCanva?: boolean;
  publishingInProgress?: boolean;
  reload?: boolean;
  startFromThis?: boolean;
};

function Header({ className, downloading = false, inCanva = true, publishingInProgress = false, reload = false, startFromThis = false }: HeaderProps) {
  return (
    <div className={className || "bg-[#131316] relative w-[1920px]"} data-name="Header">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between relative size-full">
          <div className="content-stretch flex gap-[16px] items-center pl-[12px] pr-[24px] py-[12px] relative shrink-0" data-name="Logo+Breadcrumb">
            <Logo className="overflow-clip relative shrink-0 size-[32px]" />
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Breadcrumb">
              <div className="content-stretch flex items-center relative rounded-[4px] shrink-0" data-name="Item / Link">
                <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.65)] tracking-[-0.14px] whitespace-nowrap">
                  <p className="leading-[1.4]">Makeup</p>
                </div>
              </div>
              {inCanva && <div className="bg-[#26262c] h-[16px] relative shrink-0 w-px" />}
              <div className="content-stretch flex items-center relative rounded-[4px] shrink-0" data-name="Item / Link">
                <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">
                  <p className="leading-[1.4]">Beauty product</p>
                </div>
              </div>
            </div>
            {reload && (
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Reload">
                {inCanva && <div className="bg-[#26262c] h-[32px] relative shrink-0 w-px" data-name="divider" />}
                <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
                  <p className="leading-[22px]">Reload for a faster playground</p>
                </div>
                <div className="bg-[#4570ff] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] h-[32px] relative rounded-[8px] shrink-0" data-name="Button 32 / Primary text">
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
                      <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
                        <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">
                          <p className="leading-[1.4]">Reload</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Progress">
                  <div className="absolute left-[1.71px] size-[20.571px] top-[1.71px]">
                    <div className="absolute inset-[-7.29%]">
                      <svg className="block size-full" fill="none" height="23.5714" preserveAspectRatio="none" viewBox="0 0 23.5714 23.5714" width="23.5714">
                        <circle cx="11.7857" cy="11.7857" id="Ellipse 1" r="10.2857" stroke="#40404A" strokeWidth="3" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute left-[1.71px] size-[20.571px] top-[1.71px]">
                    <div className="absolute inset-[-7.29%]">
                      <svg className="block size-full" fill="none" height="23.5714" preserveAspectRatio="none" viewBox="0 0 23.5714 23.5714" width="23.5714">
                        <path d={svgPaths.p3afcdc00} id="Ellipse 3" stroke="#2D88FF" strokeLinecap="round" strokeWidth="3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex-[1_0_0] min-w-px relative self-stretch" data-name="Avatar + Access">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[8px] items-center py-[12px] relative size-full">
                {startFromThis && (
                  <div className="bg-[#4570ff] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] h-[32px] relative rounded-[8px] shrink-0" data-name="Button 32 / Primary text">
                    <div className="flex flex-row items-center justify-center size-full">
                      <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
                        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
                          <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">
                            <p className="leading-[1.4]">Start from this</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {publishingInProgress && (
                  <div className="relative shrink-0" data-name="Progress / Text">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[8px] items-center relative size-full">
                        <div className="relative shrink-0 size-[14px]">
                          <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
                            <g clipPath="url(#clip0_0_1454)" id="Frame 2">
                              <circle cx="7" cy="7" id="Ellipse 1" r="6" stroke="#40404A" strokeWidth="2" />
                              <path d={svgPaths.p34d2100} id="Ellipse 3" stroke="#2D88FF" strokeWidth="2" />
                            </g>
                            <defs>
                              <clipPath id="clip0_0_1454">
                                <rect fill="white" height="14" width="14" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.85)] whitespace-nowrap">
                          <p className="leading-[22px]">Publishing</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center p-[12px] relative shrink-0" data-name="Avatar + Access">
            {downloading && (
              <div className="relative rounded-[32px] shrink-0 size-[32px]" data-name="Downloading">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-name="Progress">
                  <div className="absolute left-[1.71px] size-[20.571px] top-[1.71px]">
                    <div className="absolute inset-[-7.29%]">
                      <svg className="block size-full" fill="none" height="23.5714" preserveAspectRatio="none" viewBox="0 0 23.5714 23.5714" width="23.5714">
                        <circle cx="11.7857" cy="11.7857" id="Ellipse 1" r="10.2857" stroke="#40404A" strokeWidth="3" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute left-[1.71px] size-[20.571px] top-[1.71px]">
                    <div className="absolute inset-[-7.29%]">
                      <svg className="block size-full" fill="none" height="23.5714" preserveAspectRatio="none" viewBox="0 0 23.5714 23.5714" width="23.5714">
                        <path d={svgPaths.p3afcdc00} id="Ellipse 3" stroke="#2D88FF" strokeLinecap="round" strokeWidth="3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] h-[32px] relative rounded-[8px] shrink-0" data-name="Button 32 / Ghost text">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
                  <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
                    <div className="[word-break:break-word] flex flex-col font-['Saans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">
                      <p className="leading-[1.4]">English</p>
                    </div>
                    <Dropdown className="overflow-clip relative shrink-0 size-[16px]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button 32 / Ghost icon">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center relative size-full">
                  <div className="relative shrink-0 size-[16px]" data-name="question 16">
                    <div className="absolute left-0 size-[16px] top-0" data-name="Union">
                      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
                        <path d={svgPaths.p130a5800} fill="white" id="Union" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
              <div className="bg-[rgba(255,255,255,0.25)] relative rounded-[32px] shrink-0 w-[32px]" data-name="Avatar">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="relative rounded-[32px] shrink-0 size-[32px]" data-name="Image">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[32px]">
                      <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgImage} />
                      <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgImage3} />
                      <img alt="" className="absolute max-w-none object-cover rounded-[32px] size-full" src={imgImage4} />
                    </div>
                  </div>
                </div>
              </div>
              <Dropdown1 className="overflow-clip relative shrink-0 size-[16px]" />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#40404a] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Plus">
        <div className="absolute inset-[9.83%_11.61%_9.82%_11.61%]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.25" preserveAspectRatio="none" viewBox="0 0 10.75 11.25" width="10.75">
            <path d={svgPaths.p36e59000} fill="white" fillOpacity="0.45" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /MenuFold">
        <div className="absolute inset-[10.72%_5.36%_10.71%_5.36%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="11" preserveAspectRatio="none" viewBox="0 0 12.5 11" width="12.5">
            <path d={svgPaths.p3a546780} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Buttons">
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content2 />
          </div>
        </div>
      </div>
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.65)] whitespace-nowrap">SCENES</p>
      <Buttons />
    </div>
  );
}

function Intro() {
  return (
    <div className="relative shrink-0 w-full" data-name="Intro">
      <div className="content-stretch flex flex-col items-start pb-[8px] pt-[24px] px-[24px] relative size-full">
        <Title />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative" data-name="Text">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[22px] not-italic relative shrink-0 text-[14px] text-white w-full">Scene 12</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon / DownOutlined">
        <div className="absolute bottom-1/4 left-[12.89%] right-[12.89%] top-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="7" preserveAspectRatio="none" viewBox="0 0 10.3905 7" width="10.3905">
            <path d={svgPaths.p55617c0} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /More">
        <div className="absolute inset-[12.4%_43.75%_12.6%_43.75%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="10.5" preserveAspectRatio="none" viewBox="0 0 1.75 10.5" width="1.75">
            <path d={svgPaths.pa7c1480} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <button className="cursor-pointer relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content4 />
          </div>
        </div>
      </button>
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Line() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[40px]" data-name="Scene / Thumbnail">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgSceneThumbnail} />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgSceneThumbnail1} />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgSceneThumbnail2} />
        </div>
      </div>
      <Text />
      <Actions />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative" data-name="Text">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.45)] w-full">Lipstick</p>
    </div>
  );
}

function Line1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Layer / Thumbnail">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#40404a] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-contain rounded-[8px] size-full" src={imgLayerThumbnail} />
        </div>
      </div>
      <Text1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative" data-name="Text">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.45)] w-full">Foundation</p>
    </div>
  );
}

function Line2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[24px]" data-name="Layer / Thumbnail">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#40404a] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-contain rounded-[8px] size-full" src={imgLayerThumbnail1} />
        </div>
      </div>
      <Text2 />
    </div>
  );
}

function AssetList() {
  return (
    <div className="relative shrink-0 w-full" data-name="Asset list">
      <div className="content-stretch flex flex-col gap-[8px] items-start pl-[52px] pr-[8px] relative size-full">
        <Line1 />
        <Line2 />
      </div>
    </div>
  );
}

function ScenesList() {
  return (
    <div className="relative shrink-0 w-full" data-name="Scenes list">
      <div className="content-stretch flex flex-col gap-[4px] items-start px-[16px] relative size-full">
        <div className="relative rounded-[16px] shrink-0 w-full" data-name="Scene / Preview mode">
          <div className="flex flex-col justify-center size-full">
            <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[8px] relative size-full">
              <Line />
              <AssetList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Scenes() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Scenes">
      <div className="overflow-x-clip overflow-y-auto rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[24px] relative size-full">
          <Intro />
          <ScenesList />
        </div>
      </div>
      <div aria-hidden className="absolute border-[#2f2f37] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.65)] whitespace-nowrap">LIBRARY</p>
    </div>
  );
}

function Intro1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Intro">
      <div className="content-stretch flex flex-col items-start pb-[8px] pt-[24px] px-[24px] relative size-full">
        <Title1 />
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Reload">
        <div className="absolute inset-[3.13%_4.23%_3.12%_4.24%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.125" preserveAspectRatio="none" viewBox="0 0 12.8141 13.125" width="12.8141">
            <path d={svgPaths.peb50900} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Products</p>
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Plus">
        <div className="absolute inset-[9.83%_11.61%_9.82%_11.61%]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.25" preserveAspectRatio="none" viewBox="0 0 10.75 11.25" width="10.75">
            <path d={svgPaths.p36e59000} fill="white" fillOpacity="0.45" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Right">
        <div className="absolute inset-[7.7%_20.31%_7.7%_26.56%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.8441" preserveAspectRatio="none" viewBox="0 0 7.43755 11.8441" width="7.43755">
            <path d={svgPaths.p126bca00} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content7 />
          </div>
        </div>
      </div>
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TitleAndActions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title and actions">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[24px] relative size-full">
          <Title2 />
          <Actions1 />
        </div>
      </div>
    </div>
  );
}

function Thumbnails() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Thumbnails">
      <button className="cursor-pointer relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 1">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </button>
      <div className="relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 2">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <div className="relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 3">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="-translate-y-1/2 absolute aspect-[200/200] left-[10%] right-[10%] top-1/2" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.06)] bottom-[4px] right-[4px] rounded-[16px] size-[20px]" data-name="Badge Count">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center px-[8px] relative size-full">
                <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[12px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.85)] text-center whitespace-nowrap">2</p>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <AssetProductThumbnail className="relative rounded-[8px] shrink-0 size-[100px]" />
    </div>
  );
}

function ProductAssets() {
  return (
    <div className="relative shrink-0 w-full" data-name="Product assets">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start pl-[8px] py-[8px] relative size-full">
          <TitleAndActions />
          <Thumbnails />
        </div>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Reload">
        <div className="absolute inset-[3.13%_4.23%_3.12%_4.24%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="13.125" preserveAspectRatio="none" viewBox="0 0 12.8141 13.125" width="12.8141">
            <path d={svgPaths.peb50900} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Title">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">Uploads</p>
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content9 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Plus">
        <div className="absolute inset-[9.83%_11.61%_9.82%_11.61%]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.25" preserveAspectRatio="none" viewBox="0 0 10.75 11.25" width="10.75">
            <path d={svgPaths.p36e59000} fill="white" fillOpacity="0.45" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Right">
        <div className="absolute inset-[7.7%_20.31%_7.7%_26.56%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="11.8441" preserveAspectRatio="none" viewBox="0 0 7.43755 11.8441" width="7.43755">
            <path d={svgPaths.p126bca00} fill="white" fillOpacity="0.45" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content10 />
          </div>
        </div>
      </div>
      <button className="cursor-pointer relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content11 />
          </div>
        </div>
      </button>
    </div>
  );
}

function TitleAndActions1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title and actions">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[24px] relative size-full">
          <Title3 />
          <Actions2 />
        </div>
      </div>
    </div>
  );
}

function Thumbnails1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Thumbnails">
      <AssetImageThumbnail className="relative rounded-[8px] shrink-0 size-[100px]" />
      <div className="relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 2">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <div className="relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 3">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
      <div className="relative rounded-[8px] shrink-0 size-[100px]" data-name="Asset/ Product / Thumbnail / 4">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute aspect-[200/200] left-0 right-0 top-0" data-name="image 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    </div>
  );
}

function ProductAssets1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Product assets">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start pl-[8px] py-[8px] relative size-full">
          <TitleAndActions1 />
          <Thumbnails1 />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1024px] items-start justify-center left-0 right-0 top-0" data-name="Content">
      <Scenes />
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Assets">
        <div className="content-stretch flex flex-col items-start pb-[24px] relative size-full">
          <Intro1 />
          <div className="relative shrink-0 w-full" data-name="Asset / Products">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start pl-[16px] relative size-full">
                <ProductAssets />
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full" data-name="Asset / Images">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start pl-[16px] relative size-full">
                <ProductAssets1 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Top">
      <div className="relative shrink-0" data-name="Playground / Scene / Name full">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <button className="cursor-pointer h-[24px] relative rounded-[4px] shrink-0" data-name="Playground / Scene / Name">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[4px] relative size-full">
                  <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-left text-white tracking-[-0.14px] whitespace-nowrap">Scene 12</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#26262c] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[32px]" data-name="Button Circle / Secondary icon">
        <div aria-hidden className="absolute border border-[#40404a] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="cross 16">
              <div className="absolute flex items-center justify-center left-[0.93px] size-[14.142px] top-[0.93px]">
                <div className="-rotate-45 flex-none">
                  <div className="relative size-[10px]" data-name="Union">
                    <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 10 10" width="10">
                      <path d={svgPaths.p342b780} fill="white" id="Union" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LayerBackground() {
  return (
    <div className="h-[600px] relative shrink-0 w-[750px]" data-name="Layer / Background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLayerBackground} />
      </div>
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-x-1/2 absolute h-[598px] left-[calc(50%+39px)] top-px w-[1072px]" data-name="red_2">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[100.07%] left-0 max-w-none top-[-0.04%] w-full" src={imgSceneThumbnail2} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[395px] left-[calc(50%+241.5px)] opacity-50 top-[calc(50%+69.5px)] w-[167px]" data-name="cream">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[99.74%] left-[0.04%] max-w-none top-[0.06%] w-[99.83%]" src={imgLayerThumbnail1} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[77px] left-[calc(50%-143.5px)] opacity-50 top-[calc(50%+58.5px)] w-[311px]" data-name="lipstick">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[99.27%] left-[0.04%] max-w-none top-[0.2%] w-[99.81%]" src={imgLayerThumbnail} />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[88px] left-[calc(50%-62.5px)] opacity-50 top-[calc(50%+222px)] w-[189px]" data-name="cap">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[99.06%] left-[0.12%] max-w-none top-[0.61%] w-[99.84%]" src={imgCap} />
          </div>
        </div>
        <BoundingBox className="-translate-x-1/2 -translate-y-1/2 absolute h-[74px] left-[calc(50%-142px)] top-[calc(50%+57px)] w-[314px]" showHandles={false} side={false} />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[80px] left-[calc(50%-62px)] top-[calc(50%+222px)] w-[190px]" data-name="Bounding box">
          <div aria-hidden className="absolute border border-[#eab22e] border-solid inset-[-1px] pointer-events-none" />
          <div className="content-stretch flex items-start relative size-full" />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[388px] items-center justify-center left-[calc(50%+242.5px)] top-[calc(50%+68px)] w-[165px]">
          <div className="flex-none rotate-90">
            <div className="h-[165px] relative w-[388px]" data-name="Bounding box">
              <div aria-hidden className="absolute border border-[#f5a7df] border-solid inset-[-1px] pointer-events-none" />
              <div className="content-stretch flex items-start relative size-full">
                <div className="absolute bottom-[-6px] left-[-6px] overflow-clip size-[12px]" data-name="TL Layer / Hover dots">
                  <div className="absolute bg-white border border-[#f5a7df] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
                </div>
                <div className="absolute bottom-[-6px] overflow-clip right-[-6px] size-[12px]" data-name="TL Layer / Hover dots">
                  <div className="absolute bg-white border border-[#f5a7df] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
                </div>
                <div className="absolute left-[-6px] overflow-clip size-[12px] top-[-6px]" data-name="TL Layer / Hover dots">
                  <div className="absolute bg-white border border-[#f5a7df] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
                </div>
                <div className="absolute overflow-clip right-[-6px] size-[12px] top-[-6px]" data-name="TL Layer / Hover dots">
                  <div className="absolute bg-white border border-[#f5a7df] border-solid left-0 rounded-[3px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03),0px_1px_6px_-1px_rgba(0,0,0,0.02),0px_2px_4px_0px_rgba(0,0,0,0.02)] size-[12px] top-0" />
                </div>
                <div className="-translate-y-1/2 absolute h-[12px] left-[-3px] top-1/2 w-[4px]" data-name="Handle / Text / Box">
                  <div className="absolute bg-white inset-0 rounded-[2px]">
                    <div aria-hidden className="absolute border border-[#f5a7df] border-solid inset-[-1px] pointer-events-none rounded-[3px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.15)]" />
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute h-[12px] right-[-2px] top-1/2 w-[4px]" data-name="Handle / Text / Box">
                  <div className="absolute bg-white inset-0 rounded-[2px]">
                    <div aria-hidden className="absolute border border-[#f5a7df] border-solid inset-[-1px] pointer-events-none rounded-[3px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.15)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Bottom() {
  return (
    <div className="content-stretch flex items-center justify-end relative shrink-0 w-full" data-name="Bottom">
      <div className="bg-[#26262c] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button 32 / Secondary icon rectangle">
        <div aria-hidden className="absolute border border-[#40404a] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Ellipsis className="overflow-clip relative shrink-0 size-[16px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Scene() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#131316] left-[calc(50%-196px)] rounded-[16px] top-[calc(50%-32px)]" data-name="Scene">
      <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[24px] relative rounded-[inherit] size-full">
        <Top />
        <LayerBackground />
        <Bottom />
      </div>
      <div aria-hidden className="absolute border-[0.5px] border-solid border-white inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function CanvasWithRulers() {
  return (
    <div className="absolute h-[1024px] left-0 top-0 w-[1776px]" data-name="CanvasWithRulers">
      <Scene />
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon /Expand">
        <div className="absolute inset-[2.69%_2.68%_2.67%_2.68%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="15.1429" preserveAspectRatio="none" viewBox="0 0 15.1429 15.1429" width="15.1429">
            <path d={svgPaths.p376c76f0} fill="white" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[32px] shrink-0 size-[32px]" data-name="Button">
      <RulerOff className="relative shrink-0 size-[16px]" />
    </div>
  );
}

function FloatingWithRuler() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#131316] bottom-0 content-stretch flex gap-[8px] items-center left-[calc(50%+0.36px)] pl-[16px] pr-[8px] py-[8px] rounded-[32px] top-0" data-name="Floating_with ruler">
      <div aria-hidden className="absolute border border-[#26262c] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="relative shrink-0 w-[61px]" data-name="Dropdown Basic Inline">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center relative size-full">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[22px] min-w-px not-italic relative text-[14px] text-center text-white">40%</p>
            <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon / DownOutlined">
              <div className="absolute bottom-1/4 left-[12.89%] right-[12.89%] top-1/4" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="7" preserveAspectRatio="none" viewBox="0 0 10.3905 7" width="10.3905">
                  <path d={svgPaths.p55617c0} fill="white" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative rounded-[32px] shrink-0 size-[32px]" data-name="Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content12 />
          </div>
        </div>
      </div>
      <div className="bg-[#2f2f37] h-[32px] relative shrink-0 w-px" data-name="divider" />
      <Button />
    </div>
  );
}

function Toolbar() {
  return (
    <div className="content-stretch flex gap-[8px] h-[48px] items-center relative shrink-0" data-name="Toolbar">
      <div className="bg-[#4570ff] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[40px]" data-name="Button Icon Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Cursor className="overflow-clip relative shrink-0 size-[24px]" />
          </div>
        </div>
      </div>
      <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[40px]" data-name="Button Icon Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="hand 24">
              <div className="absolute h-[23.51px] left-[1.61px] top-[0.25px] w-[21.14px]" data-name="Union">
                <svg className="absolute block inset-0 size-full" fill="none" height="23.5105" preserveAspectRatio="none" viewBox="0 0 21.1405 23.5105" width="21.1405">
                  <path d={svgPaths.p298fe2f0} fill="white" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2f2f37] h-full relative shrink-0 w-px" data-name="divider" />
      <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[40px]" data-name="Button Icon Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="paint 24">
              <div className="absolute inset-[8.33%]" data-name="shape">
                <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
                  <path d={svgPaths.p9239600} fill="white" id="shape" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[40px]" data-name="Button Icon Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="eraser 24">
              <div className="absolute flex inset-[2.59%_-15.56%_-17.08%_1.08%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="flex-none h-[hypot(-51.1046cqw,51.1046cqh)] rotate-45 w-[hypot(48.8954cqw,48.8954cqh)]">
                  <div className="relative size-full" data-name="shape">
                    <svg className="absolute block inset-0 size-full" fill="none" height="19.8574" preserveAspectRatio="none" viewBox="0 0 18.999 19.8574" width="18.999">
                      <path d={svgPaths.p787dfb0} fill="white" id="shape" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[100px] shrink-0 size-[40px]" data-name="Button Icon Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="text 24">
              <div className="absolute inset-[12.5%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
                  <path d={svgPaths.p2b8af680} fill="white" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] h-[40px] relative rounded-[100px] shrink-0" data-name="Button Icon Drop Active">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[4px] items-center justify-center px-[8px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="rectangle 24">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[17.5px] top-1/2" data-name="Rectangle 8 (Stroke)">
                <svg className="absolute block inset-0 size-full" fill="none" height="17.5" preserveAspectRatio="none" viewBox="0 0 17.5 17.5" width="17.5">
                  <path d={svgPaths.p1cc06d50} fill="white" id="Rectangle 8 (Stroke)" />
                </svg>
              </div>
            </div>
            <Dropdown className="overflow-clip relative shrink-0 size-[16px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolBar() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#131316] bottom-[16px] content-stretch flex gap-[8px] h-[48px] items-center left-[calc(50%-0.5px)] px-[4px] py-[8px] rounded-[32px]" data-name="ToolBar">
      <div aria-hidden className="absolute border border-[#26262c] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Toolbar />
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[16px] contents left-[calc(50%-0.5px)]">
      <ToolBar />
    </div>
  );
}

function TaskBar() {
  return (
    <div className="absolute backdrop-blur-[16px] bg-[rgba(38,38,44,0.88)] left-[16px] rounded-[16px] top-[16px] w-[180px]" data-name="TaskBar">
      <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[8px] relative rounded-[inherit] size-full">
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="image-to-image  24">
                <div className="absolute h-[19.5px] left-[2px] top-px w-[21px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="19.5003" preserveAspectRatio="none" viewBox="0 0 21 19.5003" width="21">
                    <path d={svgPaths.p379000} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Models</p>
              <DropRight className="overflow-clip relative shrink-0 size-[16px]" />
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="combo 24">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21.523px] left-[calc(50%+0.04px)] top-[calc(50%+0.01px)] w-[21.59px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="21.5233" preserveAspectRatio="none" viewBox="0 0 21.5897 21.5233" width="21.5897">
                    <path d={svgPaths.pac99580} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Combo</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="variation 24">
                <div className="absolute h-[17.238px] left-[0.71px] top-[3.25px] w-[22.591px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="17.238" preserveAspectRatio="none" viewBox="0 0 22.5913 17.238" width="22.5913">
                    <path d={svgPaths.p3cfc6b80} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Variation</p>
            </div>
          </div>
        </div>
        <div className="bg-[#131316] relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="variation 24">
                <div className="absolute h-[17.238px] left-[0.71px] top-[3.25px] w-[22.591px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="17.238" preserveAspectRatio="none" viewBox="0 0 22.5913 17.238" width="22.5913">
                    <path d={svgPaths.p3cfc6b80} fill="#4570FF" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[#4570ff] text-[14px] text-ellipsis tracking-[-0.14px] whitespace-nowrap">Edit objects</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="blend 24">
                <div className="absolute left-[0.25px] size-[23.5px] top-[0.25px]" data-name="Vector (Stroke)">
                  <svg className="absolute block inset-0 size-full" fill="none" height="23.5" preserveAspectRatio="none" viewBox="0 0 23.5 23.5" width="23.5">
                    <path d={svgPaths.p257d3280} fill="white" id="Vector (Stroke)" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Blend</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="angle 24">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21.5px] left-1/2 top-1/2 w-[19.5px]" data-name="Polygon 1 (Stroke)">
                  <svg className="absolute block inset-0 size-full" fill="none" height="21.5004" preserveAspectRatio="none" viewBox="0 0 19.5 21.5004" width="19.5">
                    <path d={svgPaths.p2b4b0270} fill="white" id="Polygon 1 (Stroke)" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Angle</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="light 24">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21.5px] left-[calc(50%+0.5px)] top-1/2 w-[16.5px]" data-name="Vector (Stroke)">
                  <svg className="absolute block inset-0 size-full" fill="none" height="21.5" preserveAspectRatio="none" viewBox="0 0 16.5 21.5" width="16.5">
                    <path d={svgPaths.p3a1e9a80} fill="white" id="Vector (Stroke)" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Light</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="ai-eraser">
                <div className="absolute h-[20.5px] left-[1.25px] top-[2.25px] w-[21.499px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="20.5003" preserveAspectRatio="none" viewBox="0 0 21.4987 20.5003" width="21.4987">
                    <path d={svgPaths.p1b67ff00} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Remove</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="extract">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[21.5px] top-1/2" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="21.4998" preserveAspectRatio="none" viewBox="0 0 21.4995 21.4998" width="21.4995">
                    <path d={svgPaths.p37f31a80} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Segment</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="retouch">
                <div className="absolute h-[20.84px] left-[2.62px] top-[1.62px] w-[18.869px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="20.8399" preserveAspectRatio="none" viewBox="0 0 18.8691 20.8399" width="18.8691">
                    <path d={svgPaths.p21318c00} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Retouch</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="upscale">
                <div className="absolute inset-[9.38%]" data-name="shape">
                  <svg className="absolute block inset-0 size-full" fill="none" height="19.5" preserveAspectRatio="none" viewBox="0 0 19.5 19.5" width="19.5">
                    <path d={svgPaths.p397f1c80} fill="white" id="shape" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Upscale</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="outpaint">
                <div className="absolute inset-[9.38%]" data-name="shape">
                  <svg className="absolute block inset-0 size-full" fill="none" height="19.5" preserveAspectRatio="none" viewBox="0 0 19.5 19.5" width="19.5">
                    <path d={svgPaths.p17bab570} fill="white" id="shape" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Expand</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[8px] shrink-0 w-full" data-name="Taskbar / Item">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative size-full">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="replicate 24">
                <div className="absolute h-[15.51px] left-[1.25px] top-[4.24px] w-[21.166px]" data-name="Union">
                  <svg className="absolute block inset-0 size-full" fill="none" height="15.5101" preserveAspectRatio="none" viewBox="0 0 21.1663 15.5101" width="21.1663">
                    <path d={svgPaths.p3aab4780} fill="white" id="Union" />
                  </svg>
                </div>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[1.4] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.14px] whitespace-nowrap">Replicate</p>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#2f2f37] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_32px_4px_rgba(0,0,0,0.24)]" />
    </div>
  );
}

function Header1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border-[#50505d] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] py-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">Edit element settings</p>
          <div className="drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] relative rounded-[8px] shrink-0 size-[24px]" data-name="Button 24 / Ghost icon">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center relative size-full">
                <Cross className="overflow-clip relative shrink-0 size-[16px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.14px] whitespace-nowrap">Resolution</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame1 />
      <div className="bg-[#26262c] relative rounded-[8px] shrink-0" data-name="size-selector">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[2px] items-start p-[2px] relative size-full">
            <div className="bg-[#26262c] h-[20px] min-w-[32px] relative rounded-[6px] shrink-0" data-name="size-selector / items">
              <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center min-w-[inherit] px-[4px] relative size-full">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-[rgba(255,255,255,0.45)] text-center tracking-[-0.12px]">1K</p>
                </div>
              </div>
            </div>
            <div className="bg-[#50505d] h-[20px] min-w-[32px] relative rounded-[6px] shrink-0" data-name="size-selector / items">
              <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center justify-center min-w-[inherit] px-[4px] relative size-full">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Saans:Regular',sans-serif] leading-[16px] min-w-px not-italic relative text-[12px] text-center text-white tracking-[-0.12px]">2K</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#40404a] border-solid inset-[-0.5px] pointer-events-none rounded-[8.5px]" />
      </div>
    </div>
  );
}

function GenerationSettingsPrompt() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Generation settings / Prompt">
      <Frame2 />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="Icon /Minus">
        <div className="absolute inset-[45.76%_8.93%_45.75%_8.93%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" height="1.1875" preserveAspectRatio="none" viewBox="0 0 11.5 1.1875" width="11.5">
            <path d={svgPaths.p17145270} fill="white" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[14px]" data-name="plus 16">
        <div className="absolute left-[3px] size-[10px] top-[3px]" data-name="Union">
          <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 10 10" width="10">
            <path d={svgPaths.p342b780} fill="white" id="Union" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function GenerationSettings() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[78px]" data-name="Generation settings">
      <div className="bg-[#26262c] relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content14 />
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#40404a] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
      <p className="[word-break:break-word] font-['Saans:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">4</p>
      <div className="bg-[#26262c] relative rounded-[32px] shrink-0 size-[24px]" data-name="Button">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <Content15 />
          </div>
        </div>
        <div aria-hidden className="absolute border border-[#40404a] border-solid inset-0 pointer-events-none rounded-[32px]" />
      </div>
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Content">
      <div className="[word-break:break-word] flex flex-col font-['Saans:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[-0.16px] whitespace-nowrap">
        <p className="leading-[24px]">Apply</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <GenerationSettings />
      <div className="bg-[#4570ff] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.03),0px_1px_3px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.02)] h-[40px] relative rounded-[100px] shrink-0" data-name="Button 40 / Primary text">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] relative size-full">
            <Content16 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Content13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <GenerationSettingsPrompt />
        <Frame />
      </div>
    </div>
  );
}

function GenerationSettingsEmpty() {
  return (
    <div className="absolute backdrop-blur-[16px] bg-[rgba(38,38,44,0.88)] content-stretch flex flex-col items-center justify-center left-[1107px] overflow-clip rounded-[16px] shadow-[0px_4px_32px_4px_rgba(0,0,0,0.24)] top-[112px] w-[360px]" data-name="Generation settings / Empty">
      <Header1 />
      <Content13 />
    </div>
  );
}

function Canva() {
  return (
    <div className="flex-[1_0_0] h-[1024px] min-w-px overflow-clip relative" data-name="Canva">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#131316] left-[calc(50%+145px)] size-[5000px] top-[calc(50%+25px)]" data-name="Background" />
      <CanvasWithRulers />
      <div className="absolute h-[48px] left-[1586px] top-[960px] w-[174px]" data-name="Ruler on/off">
        <FloatingWithRuler />
      </div>
      <Group />
      <TaskBar />
      <GenerationSettingsEmpty />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute content-stretch flex items-center left-0 top-[56px] w-[1920px]" data-name="Content">
      <div className="bg-[#131316] h-[1024px] relative shrink-0 w-[300px]" data-name="Sidebar">
        <div className="overflow-x-clip overflow-y-auto relative rounded-[inherit] size-full">
          <Content1 />
        </div>
        <div aria-hidden className="absolute border-[#2f2f37] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <Canva />
      <RightSidebar className="bg-[#131316] h-[1024px] relative shrink-0 w-[56px]" />
    </div>
  );
}

export default function ShowObjects() {
  return (
    <div className="bg-[#131316] relative size-full" data-name="Show objects / 2">
      <Header className="absolute bg-[#131316] left-0 right-0 top-0" />
      <Content />
    </div>
  );
}