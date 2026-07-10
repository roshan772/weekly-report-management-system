import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { getUnreadCount } from "../services/notificationService";

export default function NotificationBell() {
  const navigate = useNavigate();

  const [count, setCount] = useState(0);

  const loadCount = async () => {
    try {
      const data = await getUnreadCount();

      setCount(Number(data));
    } catch (error) {
      console.error("Notification count error", error);
    }
  };

  useEffect(() => {
    loadCount();

    const timer = setInterval(
      loadCount,

      30000,
    );

    return () => clearInterval(timer);
  }, []);

  return (
    <button
      onClick={() => navigate("/notifications")}
      aria-label={count > 0 ? `Notifications ${count} unread` : "Notifications"}
      className="

      group

      relative

      flex

      h-11

      w-11

      items-center

      justify-center


      rounded-2xl


      bg-white


      border

      border-[#E2E5F0]


      text-[#6B7280]


      shadow-sm


      transition-all

      duration-300


      hover:

      shadow-md


      hover:

      scale-105


      active:

      scale-95


      focus-visible:

      outline-none


      focus-visible:

      ring-2

      focus-visible:

      ring-[#FFB020]/50

      "
    >
      <span
        className={count > 0 ? "animate-[wiggle_1s_ease-in-out_infinite]" : ""}
      >
        <BellIcon />
      </span>

      {count > 0 && (
        <span
          className="

          absolute

          -right-1

          -top-1


          flex

          h-5

          min-w-[20px]


          items-center

          justify-center


          rounded-full


          bg-[#E11D48]


          px-1


          text-[10px]


          font-bold


          text-white


          shadow-lg


          ring-2

          ring-white


          animate-pulse


          "
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}

function BellIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      className="

transition

duration-300

group-hover:text-[#12172B]

"
    >
      <path
        d="M6 9.5a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13.5 6 9.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <path
        d="M9.5 18.5a2.5 2.5 0 0 0 5 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
