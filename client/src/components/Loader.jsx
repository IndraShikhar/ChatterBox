// import React from 'react';
// import styled from 'styled-components';

// const Loader = () => {
//     return (
//         <StyledWrapper>
//             <div className="loader">
//                 <span />
//                 <span />
//                 <span />
//                 <span />
//                 <span />
//                 <span />
//             </div>
//         </StyledWrapper>
//     );
// }

// const StyledWrapper = styled.div`
//   .loader {
//     --color: #a5a5b0;
//     --size: 70px;
//     width: var(--size);
//     height: var(--size);
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 5px;
//   }

//   .loader span {
//     width: 100%;
//     height: 100%;
//     background-color: var(--color);
//     animation: keyframes-blink 0.6s alternate infinite linear;
//   }

//   .loader span:nth-child(1) {
//     animation-delay: 0ms;
//   }

//   .loader span:nth-child(2) {
//     animation-delay: 200ms;
//   }

//   .loader span:nth-child(3) {
//     animation-delay: 300ms;
//   }

//   .loader span:nth-child(4) {
//     animation-delay: 400ms;
//   }

//   .loader span:nth-child(5) {
//     animation-delay: 500ms;
//   }

//   .loader span:nth-child(6) {
//     animation-delay: 600ms;
//   }

//   @keyframes keyframes-blink {
//     0% {
//       opacity: 0.3;
//       transform: scale(0.5) rotate(5deg);
//     }

//     50% {
//       opacity: 1;
//       transform: scale(1);
//     }
//   }`;

// export default Loader;


"use client";
import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center w-[100px] h-[100px]">
      <div className="grid grid-cols-3 gap-[5px] w-full h-full">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="w-full h-full bg-[#a5a5b0] animate-blink"
            style={{
              animationDelay: `${i * 100}ms`,
            }}
          ></span>
        ))}
      </div>

      {/* Custom keyframes for blink animation */}
      <style jsx>{`
        @keyframes blink {
          0% {
            opacity: 0.3;
            transform: scale(0.5) rotate(5deg);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-blink {
          animation: blink 0.6s alternate infinite linear;
        }
      `}</style>
    </div>
  );
}
