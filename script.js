const notices = [
  {
    status: "Bridge Bearing 확인",
    org: "국가철도공단",
    title: "춘천~속초 철도건설 제6공구 노반공사 특정공법 선정 재공모",
    date: "2026-06-10",
    url: "https://www.kr.or.kr/boardCnts/list.do?boardID=51",
    summary: "특정공법 선정 관련 공개 공고"
  },
  {
    status: "Bridge Bearing 확인",
    org: "성남시",
    title: "성남수질복원센터 소화조 준설 공사 신기술·특허 공법선정",
    date: "2026-06-09",
    url: "https://www.seongnam.go.kr/notice/publicNotice.do?menuIdx=1000499&returnURL=/main.do",
    summary: "신기술·특허 공법선정 관련 공개 공고"
  },
  {
    status: "날짜 미확인",
    org: "국토관리청",
    title: "국도21호선 창동지하통로 등 시설물보수공사 표면보수",
    date: "-",
    url: "https://www.calspia.go.kr/portal/cnpp/viewCnppCnmtRcrPsu.do",
    summary: "공법심의 원문 게시판 확인 필요"
  },
  {
    status: "Bridge Bearing 확인",
    org: "서울시",
    title: "올림픽대교 보수공사 신기술·특허공법 제안서 제출안내",
    date: "2026-06-10",
    url: "https://www.seoul.go.kr/news/news_notice.do",
    summary: "단면보수 및 교면방수 관련 공개 공고"
  },
  {
    status: "Bridge Bearing 확인",
    org: "울산시",
    title: "울산 방어진공공하수처리시설 단순관리대행 용역 기술제안서 제출안내",
    date: "2026-06-10",
    url: "https://www.ulsan.go.kr/u/rep/contents.ulsan?mId=001004002000000000",
    summary: "기술제안서 제출 관련 공개 공고"
  },
  {
    status: "Bridge Bearing 확인",
    org: "강원도",
    title: "지방도446호선 미산44지구 급경사지 정비사업 신기술·특허공법 제출 안내",
    date: "2026-06-09",
    url: "https://state.gwd.go.kr/portal/bulletin/notification",
    summary: "신기술·특허공법 선정 관련 공개 공고"
  },
  {
    status: "날짜 미확인",
    org: "한국토지주택공사(LH)",
    title: "하남감일 공공주택지구 조성공사 무동력 유량제어장치",
    date: "-",
    url: "https://partner.lh.or.kr/deliberate/deliberate.asp",
    summary: "LH 공법심의 게시판 확인 필요"
  },
  {
    status: "Bridge Bearing 확인",
    org: "충남개발공사",
    title: "공주 송선·동현지구 도시개발사업 신기술·신공법 공법제안서 제출안내",
    date: "2026-06-04",
    url: "https://www.cndc.kr/sub.do?key=2305170001",
    summary: "교량, 초기우수처리시설, 절토부 옹벽 관련 공개 공고"
  }
];

const institutions = [
  ["광역지자체", "서울시", "https://www.seoul.go.kr/news/news_notice.do", "Bridge 원문 링크 확인"],
  ["광역지자체", "부산시", "https://www.busan.go.kr/nbgosi", "Bridge 원문 링크 확인"],
  ["광역지자체", "대구시", "https://daegu.go.kr/index.do?menu_id=00940170", "Bridge 원문 링크 확인"],
  ["광역지자체", "대구시 플랫폼", "https://www.daegu.go.kr", "별도 플랫폼 URL 미확인"],
  ["광역지자체", "인천시", "https://www.incheon.go.kr", "공식 홈페이지"],
  ["광역지자체", "광주시", "https://www.gwangju.go.kr", "공식 홈페이지"],
  ["광역지자체", "대전시", "https://www.daejeon.go.kr", "공식 홈페이지"],
  ["광역지자체", "울산시", "https://www.ulsan.go.kr/u/rep/contents.ulsan?mId=001004002000000000", "Bridge 원문 링크 확인"],
  ["광역지자체", "세종시", "https://www.sejong.go.kr", "공식 홈페이지"],
  ["광역지자체", "경기도", "https://www.gg.go.kr/bbs/board.do?bsIdx=469&menuId=1547", "Bridge 원문 링크 확인"],
  ["광역지자체", "강원도", "https://state.gwd.go.kr/portal/bulletin/notification", "Bridge 원문 링크 확인"],
  ["광역지자체", "충청북도", "https://www.chungbuk.go.kr", "공식 홈페이지"],
  ["광역지자체", "충청남도", "https://www.chungnam.go.kr", "공식 홈페이지"],
  ["광역지자체", "전라북도", "https://www.jeonbuk.go.kr", "공식 홈페이지"],
  ["광역지자체", "전라남도", "https://www.jeonnam.go.kr/J0203/boardList.do?menuId=jeonnam0203000000", "Bridge 원문 링크 확인"],
  ["광역지자체", "경상북도", "https://www.gb.go.kr", "공식 홈페이지"],
  ["광역지자체", "경상남도", "https://www.gyeongnam.go.kr", "공식 홈페이지"],
  ["광역지자체", "제주도", "https://www.jeju.go.kr", "공식 홈페이지"],
  ["기초지자체", "고양시", "https://www.goyang.go.kr", "공식 홈페이지"],
  ["기초지자체", "용인시", "https://www.yongin.go.kr", "공식 홈페이지"],
  ["기초지자체", "부천시", "https://www.bucheon.go.kr", "공식 홈페이지"],
  ["기초지자체", "안산시", "https://www.ansan.go.kr", "공식 홈페이지"],
  ["기초지자체", "남양주시", "https://www.nyj.go.kr", "공식 홈페이지"],
  ["기초지자체", "화성시", "https://www.hscity.go.kr", "공식 홈페이지"],
  ["기초지자체", "평택시", "https://www.pyeongtaek.go.kr", "공식 홈페이지"],
  ["기초지자체", "시흥시", "https://www.siheung.go.kr", "공식 홈페이지"],
  ["기초지자체", "파주시", "https://www.paju.go.kr", "공식 홈페이지"],
  ["기초지자체", "광명시", "https://www.gm.go.kr", "공식 홈페이지"],
  ["기초지자체", "군포시", "https://www.gunpo.go.kr", "공식 홈페이지"],
  ["기초지자체", "오산시", "https://www.osan.go.kr", "공식 홈페이지"],
  ["기초지자체", "이천시", "https://www.icheon.go.kr", "공식 홈페이지"],
  ["기초지자체", "안성시", "https://www.anseong.go.kr", "공식 홈페이지"],
  ["기초지자체", "하남시", "https://www.hanam.go.kr", "공식 홈페이지"],
  ["기초지자체", "의왕시", "https://www.uiwang.go.kr", "공식 홈페이지"],
  ["기초지자체", "천안시", "https://www.cheonan.go.kr/kor/sub02_02_01.do", "Bridge 원문 링크 확인"],
  ["기초지자체", "아산시", "https://www.asan.go.kr", "공식 홈페이지"],
  ["기초지자체", "서산시", "https://www.seosan.go.kr", "공식 홈페이지"],
  ["기초지자체", "당진시", "https://www.dangjin.go.kr/kor/sub03_02_01_01.do", "Bridge 원문 링크 확인"],
  ["기초지자체", "태안군", "https://www.taean.go.kr", "공식 홈페이지"],
  ["기초지자체", "홍성군", "https://www.hongseong.go.kr", "공식 홈페이지"],
  ["기초지자체", "경산시", "https://www.gbgs.go.kr", "공식 홈페이지"],
  ["기초지자체", "영천시", "https://www.yc.go.kr", "공식 홈페이지"],
  ["기초지자체", "의성군", "https://www.usc.go.kr", "공식 홈페이지"],
  ["기초지자체", "청도군", "https://www.cheongdo.go.kr", "공식 홈페이지"],
  ["기초지자체", "칠곡군", "https://www.chilgok.go.kr/portal/saeol/gosi/list.do?mId=0201030000", "Bridge 원문 링크 확인"],
  ["기초지자체", "군위군", "https://www.gunwi.go.kr", "공식 홈페이지"],
  ["기초지자체", "청주시", "https://www.cheongju.go.kr", "공식 홈페이지"],
  ["기초지자체", "포항시", "https://www.pohang.go.kr", "공식 홈페이지"],
  ["기초지자체", "전주시", "https://www.jeonju.go.kr", "공식 홈페이지"],
  ["기초지자체", "창원시", "https://www.changwon.go.kr", "공식 홈페이지"],
  ["기초지자체", "수원시", "https://www.suwon.go.kr", "공식 홈페이지"],
  ["기초지자체", "성남시", "https://www.seongnam.go.kr/notice/publicNotice.do?menuIdx=1000499&returnURL=/main.do", "Bridge 원문 링크 확인"],
  ["공공기관", "한국토지주택공사(LH)", "https://partner.lh.or.kr/deliberate/deliberate.asp", "Bridge 원문 링크 확인"],
  ["공공기관", "경기주택도시공사", "https://www.gh.or.kr", "공식 홈페이지"],
  ["공공기관", "인천도시공사", "https://www.ih.co.kr", "공식 홈페이지"],
  ["공공기관", "대구도시개발공사", "https://www.dudc.or.kr", "공식 홈페이지"],
  ["공공기관", "경북개발공사", "https://www.gbdc.co.kr", "공식 홈페이지"],
  ["공공기관", "충남개발공사", "https://www.cndc.kr/sub.do?key=2305170001", "Bridge 원문 링크 확인"],
  ["공공기관", "평택도시공사", "https://www.puc.or.kr", "공식 홈페이지"],
  ["공공기관", "경남개발공사", "https://www.gndc.co.kr", "공식 홈페이지"],
  ["공공기관", "국가철도공단", "https://www.kr.or.kr/boardCnts/list.do?boardID=51", "Bridge 원문 링크 확인"],
  ["공공기관", "부산항만공사", "https://www.busanpa.com", "공식 홈페이지"],
  ["공공기관", "서울교통공사", "http://www.seoulmetro.co.kr/kr/board.do?menuIdx=546", "Bridge 원문 링크 확인"],
  ["공공기관", "서울주택도시공사(SH)", "https://www.i-sh.co.kr", "공식 홈페이지"],
  ["공공기관", "대전도시공사", "https://www.dcco.kr", "공식 홈페이지"],
  ["공공기관", "충북개발공사", "https://www.cbdc.co.kr", "공식 홈페이지"],
  ["공공기관", "부산도시공사", "https://www.bmc.busan.kr", "공식 홈페이지"],
  ["공공기관", "광주도시공사", "https://www.gmcc.co.kr", "공식 홈페이지"],
  ["중앙기관", "국토관리청", "https://www.calspia.go.kr/portal/cnpp/viewCnppCnmtRcrPsu.do", "Bridge 원문 링크 확인"],
  ["중앙기관", "행복청", "https://naacc.go.kr/WEB/contents/N3020100000.do", "Bridge 원문 링크 확인"]
].map(([category, name, url, note]) => ({ category, name, url, note }));

const rows = document.querySelector("#noticeRows");
const noticeSearch = document.querySelector("#noticeSearch");
const institutionList = document.querySelector("#institutionList");
const institutionCount = document.querySelector("#institutionCount");
const noticeCount = document.querySelector("#noticeCount");
let activeCategory = "전체";

institutionCount.textContent = institutions.length.toString();
noticeCount.textContent = notices.length.toString();

function badgeClass(status) {
  if (status.includes("Bridge")) return "badge bridge";
  if (status.includes("미확인")) return "badge pending";
  return "badge";
}

function renderNotices() {
  const query = noticeSearch.value.trim().toLowerCase();
  const filtered = notices.filter((notice) => {
    const text = `${notice.status} ${notice.org} ${notice.title} ${notice.date} ${notice.summary}`.toLowerCase();
    return text.includes(query);
  });

  rows.innerHTML = filtered
    .map(
      (notice) => `
        <tr>
          <td><span class="${badgeClass(notice.status)}">${notice.status}</span></td>
          <td>${notice.org}</td>
          <td>
            <strong>${notice.title}</strong>
            <p class="row-note">${notice.summary}</p>
          </td>
          <td>${notice.date}</td>
          <td><a href="${notice.url}" target="_blank" rel="noopener">원문</a></td>
        </tr>
      `
    )
    .join("");
}

function renderInstitutions() {
  const filtered = institutions.filter((item) => activeCategory === "전체" || item.category === activeCategory);
  institutionList.innerHTML = filtered
    .map(
      (item) => `
        <article class="institution">
          <div>
            <p>${item.category}</p>
            <h3>${item.name}</h3>
          </div>
          <a href="${item.url}" target="_blank" rel="noopener">사이트 열기</a>
          <p>${item.note}</p>
        </article>
      `
    )
    .join("");
}

noticeSearch.addEventListener("input", renderNotices);

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderInstitutions();
  });
});

renderNotices();
renderInstitutions();
