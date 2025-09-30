import React, { useState } from "react";

const Buttons = () => {
  const [state, setState] = useState("all");
  console.log(state);

  return (
    <div>
      {/* hi..............................................................................
      Buttons.jsx */}
      <div className="flex justify-center gap-10">
        <button
          onClick={() => setState("all")}
          className={`     border-2 border-cyan-950 ${
            state === "all" ? "bg-red-500" : ""
          }       `}
        >
          all
        </button>
        <button
          onClick={() => setState("received")}
          className={`    border-2 border-cyan-950     ${
            state === "received" ? "bg-red-500" : ""
          }`}
        >
          received
        </button>
        <button
          onClick={() => setState("working")}
          className={`  border-2 border-cyan-950  ${
            state === "working" ? "bg-red-500" : ""
          }`}
        >
          working
        </button>
        <button
          onClick={() => setState("done")}
          className={` border-2 border-cyan-950  ${
            state === "done" ? "bg-red-500" : ""
          }`}
        >
          done
        </button>
      </div>
    </div>
  );
};

export default Buttons;
