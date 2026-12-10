"use client";

import { useRef, useState } from "react";

const EDGE = 8;
const DRAG_THRESHOLD = 5;

export default function WhatsAppFloat() {
  const [pos, setPos] = useState(null);
  const ref = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);

  const onPointerDown = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    moved.current = false;
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - r.left,
      offsetY: e.clientY - r.top,
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !ref.current) return;
    if (!moved.current) {
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < DRAG_THRESHOLD) return;
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const w = ref.current.offsetWidth;
    const h = ref.current.offsetHeight;
    setPos({
      left: Math.min(Math.max(e.clientX - d.offsetX, EDGE), window.innerWidth - w - EDGE),
      top: Math.min(Math.max(e.clientY - d.offsetY, EDGE), window.innerHeight - h - EDGE),
    });
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  // A press that was dragged should not open WhatsApp.
  const onClick = (e) => {
    if (moved.current) {
      e.preventDefault();
      moved.current = false;
    }
  };

  return (
    <a
      ref={ref}
      className="wa-float"
      href="https://wa.me/918878871333"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Drag to move"
      style={pos ? { left: pos.left, top: pos.top, right: "auto", bottom: "auto" } : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.46-.72-1.69-.81-.23-.08-.39-.12-.55.12-.16.25-.63.81-.78.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28z"/>
      </svg>
    </a>
  );
}
