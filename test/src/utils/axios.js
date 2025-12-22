import axios from "axios";

// 네이버 클라이언트 ID와 시크릿 키를 헤더에 추가
// create 사용 이유 : 설정이 공통인 axios 전용 인스턴스
const axiosInstance = axios.create({
  baseURL: "/naver",
  headers: {
    "X-Naver-Client-Id": import.meta.env.VITE_NAVER_CLIENT_ID,
    "X-Naver-Client-Secret": import.meta.env.VITE_NAVER_CLIENT_SECRET,
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
