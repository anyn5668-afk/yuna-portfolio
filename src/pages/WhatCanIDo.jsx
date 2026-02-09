import React from "react";
import "./WhatCanIDo.css";

import SectionTitle from "../components/SectionTitle";

import sun from "../assets/sun.svg";
import cloudGreen from "../assets/cloud-green.svg";

export default function WhatCanIDo() {
  return (
    <section className="wcWrap" aria-label="What Can I Do Section">
      {/* 좌측 하단 햇님 */}
      <img className="wcSun" src={sun} alt="" aria-hidden="true" />

      {/* 우측 상단 구름+초록 캐릭터 */}
      <img
        className="wcCloudGreen"
        src={cloudGreen}
        alt=""
        aria-hidden="true"
      />

      {/* 중앙 타이틀 컴포넌트 */}
      <div className="wcCenter">
        <SectionTitle
          topBadge="Q1"
          question="나는 무엇을 할 수 있을까?"
          highlight="무엇"
          titleTop="Introduction to"
          titleBottomLeft="my"
          titleBottomRight="abilities"
          bottomBadge="A1"
          description={
            "UI/UX 디자이너가 되기 위해 UX의 대한 지식을 익히고\n다양한 툴을 익히며 저의 능력을 키워가고 있어요!"
          }
        />
      </div>
    </section>
  );
}
