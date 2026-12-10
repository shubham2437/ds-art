"use client";

import { useEffect, useRef } from "react";

const PIN_SCRIPT = "https://assets.pinterest.com/js/pinit.js";

/* Pinterest's official profile widget: it shows the account's pins inside this section. */
export default function PinterestProfile() {
  const ref = useRef(null);

  useEffect(() => {
    const build = () => {
      if (window.PinUtils && typeof window.PinUtils.build === "function") {
        window.PinUtils.build(ref.current);
      }
    };
    if (window.PinUtils) {
      build();
      return;
    }
    let script = document.querySelector(`script[src="${PIN_SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = PIN_SCRIPT;
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", build);
    return () => script.removeEventListener("load", build);
  }, []);

  return (
    <div className="pinterest-embed" ref={ref}>
      <a
        data-pin-do="embedUser"
        data-pin-board-width="400"
        data-pin-scale-height="560"
        data-pin-scale-width="90"
        href="https://in.pinterest.com/dsartsatna/"
      ></a>
    </div>
  );
}
