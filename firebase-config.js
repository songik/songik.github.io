// Firebase 초기화 설정
const firebaseConfig = {
  apiKey: "AIzaSyAcIh4vkqkpkK76xHYZzaxzq2bVso2cPFA",
  authDomain: "song-homepage.firebaseapp.com",
  projectId: "song-homepage",
  storageBucket: "song-homepage.firebasestorage.app",
  messagingSenderId: "598678243934",
  appId: "1:598678243934:web:e6a301c8d08e5c244ac2cf",
  measurementId: "G-3Y5WN7XH2W"
};

// 전역 변수로 선언
window.db = null;
window.auth = null;
window.storage = null;
// 로그인에 쓰는 계정 이름 (비밀번호 아님). Firebase 콘솔 Authentication의 사용자, Firestore 규칙의 이메일과 같아야 함
window.OWNER_EMAIL = "owner@song-homepage.firebaseapp.com";

// Firebase 초기화
try {
  if (firebase.apps && firebase.apps.length === 0) {
    firebase.initializeApp(firebaseConfig);
  } else {
    firebase.app(); // 이미 초기화된 앱이 있다면 그것을 사용
  }
  
  // Firebase 서비스 참조 생성 (window 객체에 할당)
  window.db = firebase.firestore();
  // storage 스크립트는 사용하지 않아 불러오지 않으므로, 있을 때만 연결
  if (typeof firebase.auth === 'function') window.auth = firebase.auth();
  if (typeof firebase.storage === 'function') window.storage = firebase.storage();
  
  console.log("Firebase 초기화 완료");
} catch (error) {
  console.error("Firebase 초기화 오류:", error);
}
